const express = require('express');
const { db, logApiCall } = require('../db');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

// Protect every admin route with authentication + admin role authorization
router.use(requireAuth, requireRole('admin'));

function slugify(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

const API_ROUTE_REGISTRY = [
  { method: 'GET', path: '/api/health', auth: 'Public', description: 'Server health, database engine, and persistence status' },
  { method: 'GET', path: '/api/products/taxonomy', auth: 'Public', description: 'Live departments, curated collections, and brands with counts' },
  { method: 'GET', path: '/api/products/suggestions', auth: 'Public', description: 'Instant autocomplete suggestions across products, SKUs, and tags' },
  { method: 'GET', path: '/api/products', auth: 'Public', description: 'Paginated catalog search, filtering, and sorting' },
  { method: 'GET', path: '/api/products/:id', auth: 'Public', description: 'Single product details, specs, gallery, reviews, and related items' },
  { method: 'POST', path: '/api/products', auth: 'Admin', description: 'Publish new product with unique SKU and collection links' },
  { method: 'PATCH', path: '/api/products/:id', auth: 'Admin', description: 'Update product price, MRP, stock, collections, and details' },
  { method: 'DELETE', path: '/api/products/:id', auth: 'Admin', description: 'Remove product from catalog' },
  { method: 'POST', path: '/api/auth/register', auth: 'Public', description: 'Register new shopper account' },
  { method: 'POST', path: '/api/auth/login', auth: 'Public', description: 'Authenticate user and issue JWT' },
  { method: 'GET', path: '/api/auth/me', auth: 'User', description: 'Verify active session and retrieve profile' },
  { method: 'GET', path: '/api/wishlist', auth: 'User', description: 'Read signed-in shopper wishlist' },
  { method: 'POST', path: '/api/wishlist/toggle', auth: 'User', description: 'Toggle product in signed-in shopper wishlist' },
  { method: 'POST', path: '/api/coupons/apply', auth: 'Public', description: 'Validate demo promo code against subtotal' },
  { method: 'GET', path: '/api/shipping/pincode/:pincode', auth: 'Public', description: 'Postal-area lookup (sample demo, no courier connected)' },
  { method: 'GET', path: '/api/payments/methods', auth: 'Public', description: 'List simulated demo payment methods' },
  { method: 'POST', path: '/api/payments/create-order', auth: 'Public', description: 'Create demo payment intent (no real charge)' },
  { method: 'POST', path: '/api/payments/verify', auth: 'Public', description: 'Simulate payment verification' },
  { method: 'POST', path: '/api/orders', auth: 'User', description: 'Record demo order with atomic stock update' },
  { method: 'GET', path: '/api/orders', auth: 'User', description: 'Fetch signed-in customer demo orders' },
  { method: 'GET', path: '/api/admin/overview', auth: 'Admin', description: 'Live database metrics, DB connectivity, and breakdown analytics' },
  { method: 'GET', path: '/api/admin/customers', auth: 'Admin', description: 'Paginated registered customer directory' },
  { method: 'PATCH', path: '/api/admin/customers/:id/status', auth: 'Admin', description: 'Activate or suspend customer account' },
  { method: 'GET', path: '/api/admin/orders', auth: 'Admin', description: 'Paginated demo order management list' },
  { method: 'PATCH', path: '/api/admin/orders/:orderId/status', auth: 'Admin', description: 'Update demo order tracking status' },
  { method: 'GET', path: '/api/admin/inventory/history', auth: 'Admin', description: 'Paginated inventory audit log' },
  { method: 'PATCH', path: '/api/admin/inventory/bulk', auth: 'Admin', description: 'Bulk transactional stock and price update' },
  { method: 'GET', path: '/api/admin/monitoring', auth: 'Admin', description: 'Endpoint logs, error logs, DB latency, and server health' }
];

// A. Overview Module (Real DB Data Only)
router.get('/overview', async (req, res, next) => {
  try {
    const dbStart = Date.now();
    await db.get('SELECT 1 AS ok');
    const dbLatencyMs = Date.now() - dbStart;

    const [
      prodStats,
      userStats,
      orderStats,
      deptCountRow,
      colCountRow,
      reviewCountRow,
      byDeptRows,
      byColRows,
      recentApiErrorsRow
    ] = await Promise.all([
      db.get(`
        SELECT
          COUNT(*) AS total,
          COALESCE(SUM(stock), 0) AS total_units,
          SUM(CASE WHEN stock > 0 AND stock <= 10 THEN 1 ELSE 0 END) AS low_stock,
          SUM(CASE WHEN stock <= 0 THEN 1 ELSE 0 END) AS out_of_stock
        FROM products
      `),
      db.get(`
        SELECT
          COUNT(*) AS total,
          SUM(CASE WHEN role = 'shopper' THEN 1 ELSE 0 END) AS customers,
          SUM(CASE WHEN role = 'admin' THEN 1 ELSE 0 END) AS admins,
          SUM(CASE WHEN COALESCE(status, 'active') = 'suspended' THEN 1 ELSE 0 END) AS suspended
        FROM users
      `),
      db.get(`
        SELECT
          COUNT(*) AS total,
          COALESCE(SUM(total_amount), 0) AS demo_revenue
        FROM orders
      `),
      db.get('SELECT COUNT(*) AS count FROM departments'),
      db.get('SELECT COUNT(*) AS count FROM collections'),
      db.get('SELECT COUNT(*) AS count FROM reviews'),
      db.all('SELECT category AS name, COUNT(*) AS count FROM products GROUP BY category ORDER BY count DESC'),
      db.all('SELECT collection_name AS name, COUNT(*) AS count FROM product_collections GROUP BY collection_name ORDER BY count DESC LIMIT 8'),
      db.get('SELECT COUNT(*) AS errors FROM api_logs WHERE status_code >= 400')
    ]);

    await logApiCall('GET', '/api/admin/overview', 200, 'Admin overview loaded');

    return res.json({
      metrics: {
        totalProducts: Number(prodStats?.total || 0),
        totalStockUnits: Number(prodStats?.total_units || 0),
        lowStockCount: Number(prodStats?.low_stock || 0),
        outOfStockCount: Number(prodStats?.out_of_stock || 0),
        totalCustomers: Number(userStats?.customers || 0),
        totalUsers: Number(userStats?.total || 0),
        totalAdmins: Number(userStats?.admins || 0),
        suspendedUsers: Number(userStats?.suspended || 0),
        totalOrders: Number(orderStats?.total || 0),
        demoOrderVolume: Number(orderStats?.demo_revenue || 0),
        departmentCount: Number(deptCountRow?.count || 0),
        collectionCount: Number(colCountRow?.count || 0),
        reviewCount: Number(reviewCountRow?.count || 0),
        recentErrorCount: Number(recentApiErrorsRow?.errors || 0)
      },
      health: {
        apiStatus: 'Online',
        databaseConnected: true,
        databaseEngine: db.engineName,
        dbLatencyMs,
        uptimeSeconds: Math.round(process.uptime()),
        persistenceMode: db.isPostgres
          ? 'Persistent PostgreSQL (DATABASE_URL)'
          : (db.isServerless ? 'Temporary Serverless SQLite (/tmp)' : 'Local SQLite Disk File')
      },
      charts: {
        productsByDepartment: byDeptRows.map(r => ({ name: r.name, count: Number(r.count) })),
        topCollections: byColRows.map(r => ({ name: r.name, count: Number(r.count) }))
      }
    });
  } catch (err) {
    return next(err);
  }
});

// D. Customer Management
router.get('/customers', async (req, res, next) => {
  try {
    const search = String(req.query.search || '').trim().toLowerCase();
    const status = String(req.query.status || 'all').toLowerCase();
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, Number.parseInt(req.query.limit, 10) || 20));
    const offset = (page - 1) * limit;

    const where = ['1=1'];
    const params = [];

    if (search) {
      where.push('(LOWER(u.name) LIKE ? OR LOWER(u.email) LIKE ?)');
      const term = `%${search}%`;
      params.push(term, term);
    }
    if (status === 'active' || status === 'suspended') {
      where.push("COALESCE(u.status, 'active') = ?");
      params.push(status);
    }

    const whereSql = where.join(' AND ');
    const countRow = await db.get(`SELECT COUNT(*) AS total FROM users u WHERE ${whereSql}`, params);
    const total = Number(countRow?.total || 0);

    const rows = await db.all(
      `SELECT
        u.id,
        u.name,
        u.email,
        u.role,
        COALESCE(u.status, 'active') AS status,
        u.created_at,
        (SELECT COUNT(*) FROM orders o WHERE LOWER(o.user_email) = LOWER(u.email)) AS order_count,
        (SELECT COUNT(*) FROM wishlist w WHERE LOWER(w.user_email) = LOWER(u.email)) AS wishlist_count
      FROM users u
      WHERE ${whereSql}
      ORDER BY u.id DESC
      LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    await logApiCall('GET', '/api/admin/customers', 200, `${rows.length} users listed`);
    return res.json({
      total,
      page,
      limit,
      customers: rows.map(u => ({
        id: Number(u.id),
        name: u.name,
        email: u.email,
        role: u.role,
        status: u.status || 'active',
        orderCount: Number(u.order_count || 0),
        wishlistCount: Number(u.wishlist_count || 0),
        createdAt: u.created_at
      }))
    });
  } catch (err) {
    return next(err);
  }
});

router.patch('/customers/:id/status', async (req, res, next) => {
  try {
    const userId = Number(req.params.id);
    const nextStatus = String(req.body?.status || '').trim().toLowerCase();

    if (!Number.isSafeInteger(userId) || userId <= 0) {
      return res.status(400).json({ error: 'Valid user ID is required.' });
    }
    if (!['active', 'suspended'].includes(nextStatus)) {
      return res.status(400).json({ error: 'Status must be "active" or "suspended".' });
    }
    if (userId === Number(req.user.id)) {
      return res.status(400).json({ error: 'Administrators cannot change their own active status.' });
    }

    const target = await db.get('SELECT id, email, role FROM users WHERE id = ?', [userId]);
    if (!target) {
      return res.status(404).json({ error: 'User not found.' });
    }

    await db.run('UPDATE users SET status = ? WHERE id = ?', [nextStatus, userId]);
    await logApiCall('PATCH', `/api/admin/customers/${userId}/status`, 200, `User ${userId} -> ${nextStatus}`);

    return res.json({ id: userId, status: nextStatus });
  } catch (err) {
    return next(err);
  }
});

// E. Order Management (Demo Orders)
router.get('/orders', async (req, res, next) => {
  try {
    const search = String(req.query.search || '').trim().toLowerCase();
    const status = String(req.query.status || 'all');
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, Number.parseInt(req.query.limit, 10) || 20));
    const offset = (page - 1) * limit;

    const where = ['1=1'];
    const params = [];

    if (search) {
      where.push('(LOWER(order_id) LIKE ? OR LOWER(user_email) LIKE ? OR LOWER(pincode) LIKE ?)');
      const term = `%${search}%`;
      params.push(term, term, term);
    }
    if (status && status !== 'all') {
      where.push('status = ?');
      params.push(status);
    }

    const whereSql = where.join(' AND ');
    const countRow = await db.get(`SELECT COUNT(*) AS total FROM orders WHERE ${whereSql}`, params);
    const total = Number(countRow?.total || 0);

    const rows = await db.all(
      `SELECT * FROM orders WHERE ${whereSql} ORDER BY id DESC LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    await logApiCall('GET', '/api/admin/orders', 200, `${rows.length} demo orders`);
    return res.json({
      total,
      page,
      limit,
      orders: rows.map(o => ({
        id: Number(o.id),
        orderId: o.order_id,
        userEmail: o.user_email,
        items: JSON.parse(o.items_json || '[]'),
        subtotal: Number(o.subtotal),
        discount: Number(o.discount),
        totalAmount: Number(o.total_amount),
        paymentMethod: o.payment_method,
        paymentStatus: o.payment_status,
        paymentId: o.payment_id,
        shippingAddress: o.shipping_address,
        city: o.city,
        state: o.state,
        pincode: o.pincode,
        status: o.status,
        trackingStage: o.tracking_stage,
        isDemoOrder: true,
        createdAt: o.created_at,
        date: new Date(o.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
      }))
    });
  } catch (err) {
    return next(err);
  }
});

const ALLOWED_ORDER_STATUSES = [
  'Demo Confirmed',
  'Demo Packed',
  'Demo In Transit',
  'Demo Delivered',
  'Demo Cancelled'
];

router.patch('/orders/:orderId/status', async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const nextStatus = String(req.body?.status || '').trim();
    if (!ALLOWED_ORDER_STATUSES.includes(nextStatus)) {
      return res.status(400).json({ error: 'Invalid demo order status.' });
    }

    const existing = await db.get('SELECT id FROM orders WHERE order_id = ?', [orderId]);
    if (!existing) {
      return res.status(404).json({ error: 'Demo order not found.' });
    }

    await db.run(
      'UPDATE orders SET status = ?, tracking_stage = ? WHERE order_id = ?',
      [nextStatus, nextStatus, orderId]
    );
    await logApiCall('PATCH', `/api/admin/orders/${orderId}/status`, 200, nextStatus);
    return res.json({ orderId, status: nextStatus });
  } catch (err) {
    return next(err);
  }
});

// F. Inventory History & Bulk Update
router.get('/inventory/history', async (req, res, next) => {
  try {
    const search = String(req.query.search || '').trim().toLowerCase();
    const limit = Math.min(100, Math.max(1, Number.parseInt(req.query.limit, 10) || 40));

    let rows;
    if (search) {
      const term = `%${search}%`;
      rows = await db.all(
        `SELECT * FROM inventory_logs
         WHERE LOWER(sku) LIKE ? OR LOWER(product_title) LIKE ? OR LOWER(reason) LIKE ?
         ORDER BY id DESC LIMIT ?`,
        [term, term, term, limit]
      );
    } else {
      rows = await db.all('SELECT * FROM inventory_logs ORDER BY id DESC LIMIT ?', [limit]);
    }

    return res.json({
      logs: rows.map(r => ({
        id: Number(r.id),
        productId: r.product_id ? Number(r.product_id) : null,
        sku: r.sku,
        productTitle: r.product_title,
        previousStock: Number(r.previous_stock),
        newStock: Number(r.new_stock),
        delta: Number(r.delta),
        reason: r.reason,
        changedBy: r.changed_by,
        createdAt: r.created_at
      }))
    });
  } catch (err) {
    return next(err);
  }
});

router.patch('/inventory/bulk', async (req, res, next) => {
  try {
    const updates = req.body?.updates;
    const reason = typeof req.body?.reason === 'string' && req.body.reason.trim()
      ? req.body.reason.trim().slice(0, 120)
      : 'Bulk inventory update';

    if (!Array.isArray(updates) || updates.length === 0 || updates.length > 100) {
      return res.status(400).json({ error: 'Provide between 1 and 100 inventory updates.' });
    }

    const updatedProducts = await db.transaction(async (tx) => {
      const results = [];
      for (const item of updates) {
        const productId = Number(item?.id);
        const stock = Number(item?.stock);

        if (!Number.isSafeInteger(productId) || productId <= 0 || !Number.isSafeInteger(stock) || stock < 0 || stock > 1000000) {
          const err = new Error('Each item requires a valid product ID and whole-number stock between 0 and 1,000,000.');
          err.status = 400;
          throw err;
        }

        const current = await tx.get('SELECT id, sku, title, stock, price, mrp FROM products WHERE id = ?', [productId]);
        if (!current) {
          const err = new Error(`Product ID ${productId} not found.`);
          err.status = 404;
          throw err;
        }

        const nextPrice = item.price !== undefined ? Number(item.price) : Number(current.price);
        const nextMrp = item.mrp !== undefined ? Number(item.mrp) : Number(current.mrp);
        if (!Number.isSafeInteger(nextPrice) || nextPrice < 1 || !Number.isSafeInteger(nextMrp) || nextMrp < nextPrice) {
          const err = new Error(`Invalid price/MRP for SKU ${current.sku}.`);
          err.status = 400;
          throw err;
        }

        await tx.run(
          'UPDATE products SET stock = ?, price = ?, mrp = ? WHERE id = ?',
          [stock, nextPrice, nextMrp, productId]
        );

        const prevStock = Number(current.stock) || 0;
        if (stock !== prevStock) {
          await tx.run(
            `INSERT INTO inventory_logs (product_id, sku, product_title, previous_stock, new_stock, delta, reason, changed_by)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [productId, current.sku || `NX-${productId}`, current.title, prevStock, stock, stock - prevStock, reason, req.user.email]
          );
        }
        results.push({ id: productId, sku: current.sku, stock, price: nextPrice, mrp: nextMrp });
      }
      return results;
    });

    await logApiCall('PATCH', '/api/admin/inventory/bulk', 200, `${updatedProducts.length} SKUs updated`);
    return res.json({ updatedCount: updatedProducts.length, updated: updatedProducts });
  } catch (err) {
    if (err.status) return res.status(err.status).json({ error: err.message });
    return next(err);
  }
});

// C. Department & Collection Management
router.get('/departments', async (req, res, next) => {
  try {
    const depts = await db.all('SELECT * FROM departments ORDER BY id ASC');
    const counts = await db.all('SELECT category, COUNT(*) AS count FROM products GROUP BY category');
    const countMap = Object.fromEntries(counts.map(r => [r.category, Number(r.count)]));

    return res.json({
      departments: depts.map(d => ({
        id: Number(d.id),
        slug: d.slug,
        name: d.name,
        shortName: d.short_name,
        icon: d.icon,
        bg: d.bg,
        text: d.text,
        hover: d.hover,
        description: d.description,
        productCount: countMap[d.name] || 0
      }))
    });
  } catch (err) {
    return next(err);
  }
});

router.post('/departments', async (req, res, next) => {
  try {
    const { name, icon, description } = req.body || {};
    if (!name || typeof name !== 'string' || !name.trim() || name.trim().length > 60) {
      return res.status(400).json({ error: 'Department name (up to 60 characters) is required.' });
    }
    const cleanName = name.trim();
    const slug = slugify(cleanName);

    const existing = await db.get('SELECT id FROM departments WHERE LOWER(name) = ? OR slug = ?', [cleanName.toLowerCase(), slug]);
    if (existing) {
      return res.status(409).json({ error: 'A department with this name already exists.' });
    }

    const id = await db.insertGetId(
      `INSERT INTO departments (slug, name, short_name, icon, bg, text, hover, description)
       VALUES (?, ?, ?, ?, 'bg-cyan-100', 'text-cyan-700', 'hover:bg-cyan-50', ?)`,
      [slug, cleanName, cleanName.split(' ')[0], (icon && String(icon).trim()) || 'fa-layer-group', (description && String(description).trim().slice(0, 220)) || '']
    );

    await logApiCall('POST', '/api/admin/departments', 201, cleanName);
    const created = await db.get('SELECT * FROM departments WHERE id = ?', [id]);
    return res.status(201).json({ ...created, id: Number(created.id), productCount: 0 });
  } catch (err) {
    return next(err);
  }
});

router.patch('/departments/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const current = await db.get('SELECT * FROM departments WHERE id = ?', [id]);
    if (!current) return res.status(404).json({ error: 'Department not found.' });

    const nextName = req.body?.name ? String(req.body.name).trim().slice(0, 60) : current.name;
    const nextDesc = req.body?.description !== undefined ? String(req.body.description).trim().slice(0, 220) : current.description;
    const nextIcon = req.body?.icon ? String(req.body.icon).trim().slice(0, 40) : current.icon;

    await db.transaction(async (tx) => {
      await tx.run(
        'UPDATE departments SET name = ?, short_name = ?, icon = ?, description = ? WHERE id = ?',
        [nextName, nextName.split(' ')[0], nextIcon, nextDesc, id]
      );
      if (nextName !== current.name) {
        await tx.run('UPDATE products SET category = ? WHERE category = ?', [nextName, current.name]);
      }
    });

    await logApiCall('PATCH', `/api/admin/departments/${id}`, 200, nextName);
    return res.json({ id, name: nextName, icon: nextIcon, description: nextDesc });
  } catch (err) {
    return next(err);
  }
});

router.delete('/departments/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const current = await db.get('SELECT * FROM departments WHERE id = ?', [id]);
    if (!current) return res.status(404).json({ error: 'Department not found.' });

    const countRow = await db.get('SELECT COUNT(*) AS count FROM products WHERE category = ?', [current.name]);
    if (Number(countRow?.count || 0) > 0) {
      return res.status(409).json({
        error: `Cannot delete "${current.name}" while ${countRow.count} products are assigned to it.`
      });
    }

    await db.run('DELETE FROM departments WHERE id = ?', [id]);
    await logApiCall('DELETE', `/api/admin/departments/${id}`, 200, current.name);
    return res.json({ deleted: true, id });
  } catch (err) {
    return next(err);
  }
});

router.get('/collections', async (req, res, next) => {
  try {
    const cols = await db.all('SELECT * FROM collections ORDER BY id ASC');
    const counts = await db.all('SELECT collection_name, COUNT(*) AS count FROM product_collections GROUP BY collection_name');
    const countMap = Object.fromEntries(counts.map(r => [r.collection_name, Number(r.count)]));

    return res.json({
      collections: cols.map(c => ({
        id: Number(c.id),
        slug: c.slug,
        name: c.name,
        tag: c.tag,
        tagColor: c.tag_color,
        gradient: c.gradient,
        image: c.image,
        description: c.description,
        productCount: countMap[c.name] || 0
      }))
    });
  } catch (err) {
    return next(err);
  }
});

router.post('/collections', async (req, res, next) => {
  try {
    const { name, tag, image, description } = req.body || {};
    if (!name || typeof name !== 'string' || !name.trim() || name.trim().length > 60) {
      return res.status(400).json({ error: 'Collection name (up to 60 characters) is required.' });
    }
    const cleanName = name.trim();
    const slug = slugify(cleanName);

    const existing = await db.get('SELECT id FROM collections WHERE LOWER(name) = ? OR slug = ?', [cleanName.toLowerCase(), slug]);
    if (existing) {
      return res.status(409).json({ error: 'A collection with this name already exists.' });
    }

    const defaultImg = (image && String(image).trim()) || 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=80';
    const id = await db.insertGetId(
      `INSERT INTO collections (slug, name, tag, tag_color, gradient, image, description)
       VALUES (?, ?, ?, 'text-cyan-700 bg-cyan-50', 'from-slate-900 via-indigo-950 to-cyan-900', ?, ?)`,
      [slug, cleanName, (tag && String(tag).trim().slice(0, 30)) || 'Curated Edit', defaultImg, (description && String(description).trim().slice(0, 220)) || '']
    );

    await logApiCall('POST', '/api/admin/collections', 201, cleanName);
    const created = await db.get('SELECT * FROM collections WHERE id = ?', [id]);
    return res.status(201).json({ ...created, id: Number(created.id), productCount: 0 });
  } catch (err) {
    return next(err);
  }
});

router.patch('/collections/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const current = await db.get('SELECT * FROM collections WHERE id = ?', [id]);
    if (!current) return res.status(404).json({ error: 'Collection not found.' });

    const nextName = req.body?.name ? String(req.body.name).trim().slice(0, 60) : current.name;
    const nextTag = req.body?.tag !== undefined ? String(req.body.tag).trim().slice(0, 30) : current.tag;
    const nextImage = req.body?.image !== undefined ? String(req.body.image).trim() : current.image;
    const nextDesc = req.body?.description !== undefined ? String(req.body.description).trim().slice(0, 220) : current.description;

    await db.transaction(async (tx) => {
      await tx.run(
        'UPDATE collections SET name = ?, tag = ?, image = ?, description = ? WHERE id = ?',
        [nextName, nextTag, nextImage, nextDesc, id]
      );
      if (nextName !== current.name) {
        await tx.run('UPDATE product_collections SET collection_name = ? WHERE collection_name = ?', [nextName, current.name]);
        await tx.run('UPDATE products SET collection = ? WHERE collection = ?', [nextName, current.name]);
      }
    });

    await logApiCall('PATCH', `/api/admin/collections/${id}`, 200, nextName);
    return res.json({ id, name: nextName, tag: nextTag, image: nextImage, description: nextDesc });
  } catch (err) {
    return next(err);
  }
});

router.delete('/collections/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const current = await db.get('SELECT * FROM collections WHERE id = ?', [id]);
    if (!current) return res.status(404).json({ error: 'Collection not found.' });

    await db.transaction(async (tx) => {
      await tx.run('DELETE FROM product_collections WHERE collection_name = ?', [current.name]);
      await tx.run('DELETE FROM collections WHERE id = ?', [id]);
    });

    await logApiCall('DELETE', `/api/admin/collections/${id}`, 200, current.name);
    return res.json({ deleted: true, id });
  } catch (err) {
    return next(err);
  }
});

// Assign multiple products to a collection (or replace membership)
router.post('/collections/:id/assign', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const productIds = Array.isArray(req.body?.productIds)
      ? req.body.productIds.map(Number).filter(n => Number.isInteger(n) && n > 0)
      : null;

    if (!productIds) {
      return res.status(400).json({ error: 'Provide a productIds array.' });
    }

    const col = await db.get('SELECT * FROM collections WHERE id = ?', [id]);
    if (!col) return res.status(404).json({ error: 'Collection not found.' });

    await db.transaction(async (tx) => {
      for (const pid of productIds) {
        const prod = await tx.get('SELECT id, collections_json FROM products WHERE id = ?', [pid]);
        if (!prod) continue;

        await tx.run(
          'INSERT INTO product_collections (product_id, collection_name) VALUES (?, ?) ON CONFLICT (product_id, collection_name) DO NOTHING',
          [pid, col.name]
        );

        let cols = [];
        try { cols = JSON.parse(prod.collections_json || '[]'); } catch { cols = []; }
        if (!cols.includes(col.name)) {
          cols.push(col.name);
          await tx.run('UPDATE products SET collections_json = ? WHERE id = ?', [JSON.stringify(cols), pid]);
        }
      }
    });

    await logApiCall('POST', `/api/admin/collections/${id}/assign`, 200, `Assigned ${productIds.length} products`);
    return res.json({ collection: col.name, assignedCount: productIds.length });
  } catch (err) {
    return next(err);
  }
});

// G & H. Backend Monitoring & API Explorer Registry
router.get('/monitoring', async (req, res, next) => {
  try {
    const dbStart = Date.now();
    await db.get('SELECT 1 AS ok');
    const dbLatencyMs = Date.now() - dbStart;

    const [recentLogs, errorLogs, summaryRow] = await Promise.all([
      db.all('SELECT * FROM api_logs ORDER BY id DESC LIMIT 40'),
      db.all('SELECT * FROM api_logs WHERE status_code >= 400 ORDER BY id DESC LIMIT 30'),
      db.get(`
        SELECT
          COUNT(*) AS total,
          SUM(CASE WHEN status_code >= 200 AND status_code < 300 THEN 1 ELSE 0 END) AS ok_count,
          SUM(CASE WHEN status_code >= 400 AND status_code < 500 THEN 1 ELSE 0 END) AS client_err_count,
          SUM(CASE WHEN status_code >= 500 THEN 1 ELSE 0 END) AS server_err_count
        FROM api_logs
      `)
    ]);

    const formatLog = l => ({
      id: Number(l.id),
      method: l.method,
      endpoint: l.endpoint,
      statusCode: Number(l.status_code),
      details: l.details,
      createdAt: l.created_at,
      timestamp: new Date(l.created_at).toLocaleTimeString()
    });

    const mem = process.memoryUsage();
    return res.json({
      server: {
        status: 'Online',
        nodeVersion: process.version,
        uptimeSeconds: Math.round(process.uptime()),
        memoryRssMb: Math.round(mem.rss / 1024 / 1024),
        environment: process.env.NODE_ENV || 'development',
        timestamp: new Date().toISOString()
      },
      database: {
        connected: true,
        engine: db.engineName,
        latencyMs: dbLatencyMs,
        persistent: db.isPostgres || !db.isServerless
      },
      summary: {
        totalLogged: Number(summaryRow?.total || 0),
        success2xx: Number(summaryRow?.ok_count || 0),
        client4xx: Number(summaryRow?.client_err_count || 0),
        server5xx: Number(summaryRow?.server_err_count || 0)
      },
      recentLogs: recentLogs.map(formatLog),
      errorLogs: errorLogs.map(formatLog),
      routes: API_ROUTE_REGISTRY
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
