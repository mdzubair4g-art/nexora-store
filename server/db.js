const path = require('node:path');
const fs = require('node:fs');

const DATABASE_URL = process.env.DATABASE_URL || process.env.POSTGRES_URL || '';
const isPostgres = Boolean(DATABASE_URL && DATABASE_URL.trim());
const isServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);

function convertPlaceholders(sql) {
  let out = '';
  let paramIndex = 1;
  let inSingleQuote = false;

  for (let i = 0; i < sql.length; i++) {
    const ch = sql[i];
    if (ch === "'") {
      out += ch;
      if (inSingleQuote && sql[i + 1] === "'") {
        out += "'";
        i++;
      } else {
        inSingleQuote = !inSingleQuote;
      }
    } else if (ch === '?' && !inSingleQuote) {
      out += '$' + paramIndex++;
    } else {
      out += ch;
    }
  }
  return out;
}

let pool = null;
let sqliteDb = null;

if (isPostgres) {
  const { Pool } = require('pg');
  const needsSsl =
    !DATABASE_URL.includes('localhost') &&
    !DATABASE_URL.includes('127.0.0.1') &&
    !DATABASE_URL.includes('sslmode=disable');

  pool = new Pool({
    connectionString: DATABASE_URL,
    ssl: needsSsl ? { rejectUnauthorized: false } : false,
    max: isServerless ? 3 : 10,
    idleTimeoutMillis: 20000,
    connectionTimeoutMillis: 10000
  });
} else {
  const { DatabaseSync } = require('node:sqlite');
  const dbDir = isServerless ? '/tmp' : __dirname;
  const dbPath = path.join(dbDir, 'nexora.db');

  if (isServerless && !fs.existsSync(dbPath)) {
    const sourceDb = path.join(__dirname, 'nexora.db');
    if (fs.existsSync(sourceDb)) {
      try {
        fs.copyFileSync(sourceDb, dbPath);
      } catch (err) {
        console.warn('Could not copy seed db to /tmp:', err.message);
      }
    }
  }
  sqliteDb = new DatabaseSync(dbPath);
}

function createSqliteAdapter(conn) {
  return {
    isPostgres: false,
    async all(sql, params = []) {
      return conn.prepare(sql).all(...params);
    },
    async get(sql, params = []) {
      const row = conn.prepare(sql).get(...params);
      return row === undefined ? null : row;
    },
    async run(sql, params = []) {
      const info = conn.prepare(sql).run(...params);
      return {
        changes: Number(info.changes || 0),
        lastInsertRowid: info.lastInsertRowid != null ? Number(info.lastInsertRowid) : null
      };
    },
    async insertGetId(sql, params = []) {
      const info = conn.prepare(sql).run(...params);
      return Number(info.lastInsertRowid);
    },
    async exec(sql) {
      conn.exec(sql);
    }
  };
}

function createPgAdapter(clientOrPool) {
  return {
    isPostgres: true,
    async all(sql, params = []) {
      const res = await clientOrPool.query(convertPlaceholders(sql), params);
      return res.rows;
    },
    async get(sql, params = []) {
      const res = await clientOrPool.query(convertPlaceholders(sql), params);
      return res.rows[0] || null;
    },
    async run(sql, params = []) {
      const res = await clientOrPool.query(convertPlaceholders(sql), params);
      return {
        changes: Number(res.rowCount || 0),
        lastInsertRowid: res.rows?.[0]?.id != null ? Number(res.rows[0].id) : null
      };
    },
    async insertGetId(sql, params = []) {
      const pgSql = /\bRETURNING\b/i.test(sql) ? sql : `${sql.trim().replace(/;$/, '')} RETURNING id`;
      const res = await clientOrPool.query(convertPlaceholders(pgSql), params);
      return res.rows?.[0]?.id != null ? Number(res.rows[0].id) : null;
    },
    async exec(sql) {
      await clientOrPool.query(sql);
    }
  };
}

const baseAdapter = isPostgres ? createPgAdapter(pool) : createSqliteAdapter(sqliteDb);

const db = {
  ...baseAdapter,
  isPostgres,
  isServerless,
  engineName: isPostgres ? 'PostgreSQL (Persistent)' : 'SQLite (Node.js native DatabaseSync)',
  async transaction(fn) {
    if (isPostgres) {
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        const tx = createPgAdapter(client);
        const result = await fn(tx);
        await client.query('COMMIT');
        return result;
      } catch (err) {
        try {
          await client.query('ROLLBACK');
        } catch (rollbackErr) {
          /* preserve original error */
        }
        throw err;
      } finally {
        client.release();
      }
    } else {
      sqliteDb.exec('BEGIN IMMEDIATE');
      try {
        const tx = createSqliteAdapter(sqliteDb);
        const result = await fn(tx);
        sqliteDb.exec('COMMIT');
        return result;
      } catch (err) {
        try {
          sqliteDb.exec('ROLLBACK');
        } catch (rollbackErr) {
          /* preserve original error */
        }
        throw err;
      }
    }
  },
  async close() {
    if (pool) await pool.end();
  }
};

let initPromise = null;

async function ensureDatabaseReady() {
  if (!initPromise) {
    initPromise = (async () => {
      const { runMigrations } = require('./migrations');
      await runMigrations(db);

      // Run idempotent seed when empty OR when v2 catalog migration hasn't been recorded yet
      const migrationRow = await db.get(
        'SELECT version FROM schema_migrations WHERE version = ?',
        ['004_sync_expanded_catalog']
      );
      const countRow = await db.get('SELECT COUNT(*) AS count FROM products');
      if (!migrationRow || !countRow || Number(countRow.count) === 0) {
        const { seed } = require('./seed');
        await seed({ quiet: true });
        await db.run(
          'INSERT INTO schema_migrations (version) VALUES (?) ON CONFLICT (version) DO NOTHING',
          ['004_sync_expanded_catalog']
        );
      }
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

async function logApiCall(method, endpoint, statusCode, details = '') {
  try {
    await db.run(
      'INSERT INTO api_logs (method, endpoint, status_code, details) VALUES (?, ?, ?, ?)',
      [method, endpoint, Number(statusCode), String(details).slice(0, 200)]
    );

    if (isPostgres) {
      await db.exec(`
        DELETE FROM api_logs
        WHERE id NOT IN (
          SELECT id FROM api_logs ORDER BY id DESC LIMIT 100
        )
      `);
    } else {
      await db.exec(`
        DELETE FROM api_logs WHERE id NOT IN (
          SELECT id FROM api_logs ORDER BY id DESC LIMIT 100
        )
      `);
    }
  } catch (err) {
    // Non-fatal logging failure
  }
}

module.exports = {
  db,
  ensureDatabaseReady,
  logApiCall
};
