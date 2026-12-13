async function ensureColumn(db, table, column, pgType, sqliteType) {
  if (db.isPostgres) {
    await db.exec(`ALTER TABLE ${table} ADD COLUMN IF NOT EXISTS ${column} ${pgType}`);
  } else {
    const cols = await db.all(`PRAGMA table_info(${table})`);
    const exists = cols.some(c => c.name === column);
    if (!exists) {
      await db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${sqliteType}`);
    }
  }
}

async function runMigrations(db) {
  const idCol = db.isPostgres ? 'SERIAL PRIMARY KEY' : 'INTEGER PRIMARY KEY AUTOINCREMENT';
  const tsCol = db.isPostgres ? 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP' : 'DATETIME DEFAULT CURRENT_TIMESTAMP';
  const floatCol = db.isPostgres ? 'DOUBLE PRECISION DEFAULT 0' : 'REAL DEFAULT 0';

  if (!db.isPostgres) {
    await db.exec('PRAGMA foreign_keys = ON;');
  }

  await db.exec(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version TEXT PRIMARY KEY,
      applied_at ${tsCol}
    );
  `);

  const appliedRows = await db.all('SELECT version FROM schema_migrations');
  const applied = new Set(appliedRows.map(r => r.version));

  if (!applied.has('001_initial_schema')) {
    await db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id ${idCol},
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        role TEXT DEFAULT 'shopper',
        created_at ${tsCol}
      );

      CREATE TABLE IF NOT EXISTS products (
        id ${idCol},
        sku TEXT UNIQUE,
        title TEXT NOT NULL,
        brand TEXT NOT NULL,
        category TEXT NOT NULL,
        collection TEXT NOT NULL,
        collections_json TEXT DEFAULT '[]',
        price INTEGER NOT NULL,
        mrp INTEGER NOT NULL,
        short_description TEXT DEFAULT '',
        detailed_description TEXT DEFAULT '',
        specs_json TEXT DEFAULT '{}',
        rating ${floatCol},
        reviews_count INTEGER DEFAULT 0,
        flash_deal INTEGER DEFAULT 0,
        is_demo INTEGER DEFAULT 1,
        is_trending INTEGER DEFAULT 0,
        is_new_arrival INTEGER DEFAULT 0,
        is_featured INTEGER DEFAULT 0,
        variants_json TEXT DEFAULT '["Standard"]',
        image TEXT NOT NULL,
        gallery_json TEXT DEFAULT '[]',
        highlights_json TEXT DEFAULT '[]',
        tags_json TEXT DEFAULT '[]',
        stock INTEGER DEFAULT 25,
        created_at ${tsCol}
      );

      CREATE TABLE IF NOT EXISTS product_collections (
        product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
        collection_name TEXT NOT NULL,
        PRIMARY KEY (product_id, collection_name)
      );

      CREATE TABLE IF NOT EXISTS reviews (
        id ${idCol},
        product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
        user_name TEXT NOT NULL,
        rating INTEGER NOT NULL,
        comment TEXT NOT NULL,
        created_at ${tsCol}
      );

      CREATE TABLE IF NOT EXISTS orders (
        id ${idCol},
        order_id TEXT UNIQUE NOT NULL,
        user_id INTEGER,
        user_email TEXT NOT NULL,
        items_json TEXT NOT NULL,
        subtotal INTEGER NOT NULL,
        discount INTEGER NOT NULL DEFAULT 0,
        total_amount INTEGER NOT NULL,
        payment_method TEXT NOT NULL,
        payment_status TEXT NOT NULL DEFAULT 'DEMO_SIMULATED',
        payment_id TEXT,
        shipping_address TEXT NOT NULL,
        city TEXT,
        state TEXT,
        pincode TEXT,
        status TEXT DEFAULT 'Confirmed',
        tracking_stage TEXT DEFAULT 'Demo Order Recorded',
        created_at ${tsCol}
      );

      CREATE TABLE IF NOT EXISTS wishlist (
        id ${idCol},
        user_email TEXT NOT NULL,
        product_id INTEGER NOT NULL,
        created_at ${tsCol},
        UNIQUE(user_email, product_id)
      );

      CREATE TABLE IF NOT EXISTS coupons (
        id ${idCol},
        code TEXT UNIQUE NOT NULL,
        discount_percent INTEGER NOT NULL,
        max_discount INTEGER,
        min_order INTEGER DEFAULT 0,
        active INTEGER DEFAULT 1
      );

      CREATE TABLE IF NOT EXISTS api_logs (
        id ${idCol},
        method TEXT NOT NULL,
        endpoint TEXT NOT NULL,
        status_code INTEGER NOT NULL,
        details TEXT,
        created_at ${tsCol}
      );

      CREATE TABLE IF NOT EXISTS newsletter_subscribers (
        id ${idCol},
        email TEXT UNIQUE NOT NULL,
        created_at ${tsCol}
      );
    `);

    await db.run('INSERT INTO schema_migrations (version) VALUES (?) ON CONFLICT (version) DO NOTHING', ['001_initial_schema']);
  }

  if (!applied.has('002_expand_products_catalog_fields')) {
    await ensureColumn(db, 'products', 'sku', 'TEXT', 'TEXT');
    await ensureColumn(db, 'products', 'collections_json', "TEXT DEFAULT '[]'", "TEXT DEFAULT '[]'");
    await ensureColumn(db, 'products', 'short_description', "TEXT DEFAULT ''", "TEXT DEFAULT ''");
    await ensureColumn(db, 'products', 'detailed_description', "TEXT DEFAULT ''", "TEXT DEFAULT ''");
    await ensureColumn(db, 'products', 'specs_json', "TEXT DEFAULT '{}'", "TEXT DEFAULT '{}'");
    await ensureColumn(db, 'products', 'gallery_json', "TEXT DEFAULT '[]'", "TEXT DEFAULT '[]'");
    await ensureColumn(db, 'products', 'tags_json', "TEXT DEFAULT '[]'", "TEXT DEFAULT '[]'");
    await ensureColumn(db, 'products', 'is_demo', 'INTEGER DEFAULT 1', 'INTEGER DEFAULT 1');
    await ensureColumn(db, 'products', 'is_trending', 'INTEGER DEFAULT 0', 'INTEGER DEFAULT 0');
    await ensureColumn(db, 'products', 'is_new_arrival', 'INTEGER DEFAULT 0', 'INTEGER DEFAULT 0');
    await ensureColumn(db, 'products', 'is_featured', 'INTEGER DEFAULT 0', 'INTEGER DEFAULT 0');

    // Ensure unique index on sku
    await db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_products_sku ON products(sku)');

    // Backfill SKUs for any legacy products without SKU
    const missingSkuRows = await db.all("SELECT id FROM products WHERE sku IS NULL OR sku = ''");
    for (const row of missingSkuRows) {
      await db.run('UPDATE products SET sku = ? WHERE id = ?', [`NX-LEG-${String(row.id).padStart(4, '0')}`, row.id]);
    }

    await db.run('INSERT INTO schema_migrations (version) VALUES (?) ON CONFLICT (version) DO NOTHING', ['002_expand_products_catalog_fields']);
  }

  if (!applied.has('003_product_collections_indexes')) {
    await db.exec(`
      CREATE TABLE IF NOT EXISTS product_collections (
        product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
        collection_name TEXT NOT NULL,
        PRIMARY KEY (product_id, collection_name)
      );
      CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
      CREATE INDEX IF NOT EXISTS idx_product_collections_name ON product_collections(collection_name);
      CREATE INDEX IF NOT EXISTS idx_orders_email ON orders(user_email);
    `);

    await db.run('INSERT INTO schema_migrations (version) VALUES (?) ON CONFLICT (version) DO NOTHING', ['003_product_collections_indexes']);
  }

  if (!applied.has('005_admin_dashboard_tables')) {
    await ensureColumn(db, 'users', 'status', "TEXT DEFAULT 'active'", "TEXT DEFAULT 'active'");

    await db.exec(`
      CREATE TABLE IF NOT EXISTS departments (
        id ${idCol},
        slug TEXT UNIQUE NOT NULL,
        name TEXT UNIQUE NOT NULL,
        short_name TEXT DEFAULT '',
        icon TEXT DEFAULT 'fa-box',
        bg TEXT DEFAULT 'bg-cyan-100',
        text TEXT DEFAULT 'text-cyan-700',
        hover TEXT DEFAULT 'hover:bg-cyan-50',
        description TEXT DEFAULT '',
        created_at ${tsCol}
      );

      CREATE TABLE IF NOT EXISTS collections (
        id ${idCol},
        slug TEXT UNIQUE NOT NULL,
        name TEXT UNIQUE NOT NULL,
        tag TEXT DEFAULT 'Curated',
        tag_color TEXT DEFAULT 'text-cyan-700 bg-cyan-50',
        gradient TEXT DEFAULT 'from-slate-900 via-indigo-950 to-cyan-900',
        image TEXT DEFAULT '',
        description TEXT DEFAULT '',
        created_at ${tsCol}
      );

      CREATE TABLE IF NOT EXISTS inventory_logs (
        id ${idCol},
        product_id INTEGER REFERENCES products(id) ON DELETE SET NULL,
        sku TEXT NOT NULL,
        product_title TEXT NOT NULL,
        previous_stock INTEGER NOT NULL,
        new_stock INTEGER NOT NULL,
        delta INTEGER NOT NULL,
        reason TEXT DEFAULT 'Manual update',
        changed_by TEXT DEFAULT 'system',
        created_at ${tsCol}
      );

      CREATE INDEX IF NOT EXISTS idx_inventory_logs_product ON inventory_logs(product_id);
      CREATE INDEX IF NOT EXISTS idx_inventory_logs_created ON inventory_logs(created_at);
    `);

    const taxonomy = require('../shared/taxonomy.json');
    for (const d of taxonomy.departments) {
      await db.run(
        `INSERT INTO departments (slug, name, short_name, icon, bg, text, hover, description)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT (name) DO NOTHING`,
        [d.id, d.name, d.shortName || d.name, d.icon, d.bg, d.text, d.hover, d.description || '']
      );
    }

    for (const c of taxonomy.collections) {
      await db.run(
        `INSERT INTO collections (slug, name, tag, tag_color, gradient, image, description)
         VALUES (?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT (name) DO NOTHING`,
        [c.id, c.name, c.tag, c.tagColor, c.gradient, c.image || '', c.description || '']
      );
    }

    await db.run('INSERT INTO schema_migrations (version) VALUES (?) ON CONFLICT (version) DO NOTHING', ['005_admin_dashboard_tables']);
  }
}

module.exports = { runMigrations };
