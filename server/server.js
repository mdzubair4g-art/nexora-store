require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('node:path');
const fs = require('node:fs');
const { authMiddleware } = require('./middleware/auth');
const { db, ensureDatabaseReady, logApiCall } = require('./db');
const taxonomy = require('../shared/taxonomy.json');

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');
const wishlistRoutes = require('./routes/wishlist');
const couponRoutes = require('./routes/coupons');
const shippingRoutes = require('./routes/shipping');
const paymentRoutes = require('./routes/payments');
const statsRoutes = require('./routes/stats');
const docsRoutes = require('./routes/docs');
const newsletterRoutes = require('./routes/newsletter');
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 5000;

app.disable('x-powered-by');
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  if (req.path.startsWith('/api')) res.setHeader('Cache-Control', 'no-store');
  next();
});

const defaultOrigins = [
  'http://localhost:3000',
  'http://localhost:5000',
  'https://nexora-store-zeta.vercel.app'
];
if (process.env.VERCEL_URL) {
  defaultOrigins.push(`https://${process.env.VERCEL_URL}`);
}
const envOrigins = (process.env.CORS_ORIGINS || '')
  .split(',')
  .map(o => o.trim())
  .filter(Boolean);
const allowedOrigins = Array.from(new Set([...defaultOrigins, ...envOrigins]));

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin) || origin.endsWith('.vercel.app')) {
      return callback(null, true);
    }
    const error = new Error('Origin is not allowed by CORS');
    error.status = 403;
    return callback(error);
  },
  methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '128kb', strict: true }));

// Ensure database migrations & idempotent seeding are initialized before API/SSR routes
app.use(async (req, res, next) => {
  if (req.path.startsWith('/api') || req.path === '/sitemap.xml') {
    try {
      await ensureDatabaseReady();
    } catch (err) {
      return next(err);
    }
  }
  return next();
});

app.use(authMiddleware);

// Health check endpoint
app.get('/api/health', async (req, res) => {
  await logApiCall('GET', '/api/health', 200, 'Server healthy');
  const persistenceNote = db.isPostgres
    ? 'Persistent PostgreSQL via DATABASE_URL.'
    : (db.isServerless
        ? 'Temporary serverless SQLite storage (/tmp); configure DATABASE_URL for persistent production storage.'
        : 'Local SQLite file on the host disk.');

  let departmentsCount = taxonomy.departments.length;
  let collectionsCount = taxonomy.collections.length;
  try {
    const [dRow, cRow] = await Promise.all([
      db.get('SELECT COUNT(*) as c FROM departments'),
      db.get('SELECT COUNT(*) as c FROM collections')
    ]);
    if (dRow && Number(dRow.c) > 0) departmentsCount = Number(dRow.c);
    if (cRow && Number(cRow.c) > 0) collectionsCount = Number(cRow.c);
  } catch {
    // Fallback to static taxonomy counts before migrations complete
  }

  res.json({
    status: 'online',
    platform: 'NEXORA.in Full-Stack Engine',
    database: db.engineName,
    persistence: persistenceNote,
    checkoutMode: 'Portfolio demonstration only; no real payment or courier is connected.',
    departmentsCount,
    collectionsCount,
    timestamp: new Date().toISOString()
  });
});

// Mount API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/coupons', couponRoutes);
app.use('/api/shipping', shippingRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/newsletter', newsletterRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api-docs', docsRoutes);
app.get('/api', (req, res) => res.redirect('/api-docs'));

// Dynamic Sitemap for SEO
app.get('/sitemap.xml', async (req, res, next) => {
  try {
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const [products, deptRows, colRows] = await Promise.all([
      db.all('SELECT id FROM products ORDER BY id ASC'),
      db.all('SELECT name FROM departments ORDER BY id ASC'),
      db.all('SELECT name FROM collections ORDER BY id ASC')
    ]);
    const depts = deptRows.length ? deptRows : taxonomy.departments;
    const cols = colRows.length ? colRows : taxonomy.collections;
    const urls = [
      `${baseUrl}/`,
      ...depts.map(d => `${baseUrl}/?department=${encodeURIComponent(d.name)}`),
      ...cols.map(c => `${baseUrl}/?collection=${encodeURIComponent(c.name)}`),
      ...products.map(p => `${baseUrl}/?product=${p.id}`)
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map(u => `  <url><loc>${u.replace(/&/g, '&amp;')}</loc></url>`)
      .join('\n')}\n</urlset>`;
    res.setHeader('Content-Type', 'application/xml');
    return res.send(xml);
  } catch (err) {
    return next(err);
  }
});

// Static Client Serving (Production Bundle)
const clientDist = path.join(__dirname, '../client/dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

// 404 handler for unmatched API routes
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.url} not found` });
});

// Global error handler
app.use((err, req, res, next) => {
  const status = Number.isInteger(err.status) && err.status >= 400 && err.status < 500 ? err.status : 500;
  if (status >= 500) console.error('Server error:', err);
  const message = status === 413
    ? 'Request body is too large.'
    : status === 403
      ? 'This request origin is not allowed.'
      : status === 400
        ? 'The request body is invalid.'
        : 'Internal server error. Please try again later.';
  logApiCall(req.method, req.originalUrl || req.path || '/api', status, String(err?.message || message).slice(0, 120)).catch(() => {});
  res.status(status).json({ error: message });
});

if (!process.env.VERCEL && require.main === module) {
  ensureDatabaseReady()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`===============================================`);
        console.log(`  NEXORA.in REST API Engine running on :${PORT} `);
        console.log(`  Database: ${db.engineName}`);
        console.log(`  Departments: ${taxonomy.departments.length} | Collections: ${taxonomy.collections.length}`);
        console.log(`===============================================`);
      });
    })
    .catch((err) => {
      console.error('Failed to initialize database:', err);
      process.exit(1);
    });
}

module.exports = app;
