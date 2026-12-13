const express = require('express');
const { db, logApiCall } = require('../db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/', requireAuth, async (req, res, next) => {
  try {
    const email = String(req.user.email || '').toLowerCase();
    const rows = await db.all(
      `SELECT p.* FROM wishlist w
       JOIN products p ON w.product_id = p.id
       WHERE LOWER(w.user_email) = ?
       ORDER BY w.id DESC`,
      [email]
    );

    const productIds = rows.map(row => Number(row.id));
    await logApiCall('GET', '/api/wishlist', 200, `${productIds.length} items for signed-in user`);
    return res.json({
      count: productIds.length,
      productIds,
      items: rows.map(p => ({
        id: Number(p.id),
        sku: p.sku,
        title: p.title,
        brand: p.brand,
        category: p.category,
        price: Number(p.price),
        mrp: Number(p.mrp),
        rating: Number(p.reviews_count) > 0 ? Number(p.rating) : 0,
        reviewsCount: Number(p.reviews_count) || 0,
        stock: Number(p.stock) || 0,
        image: p.image
      }))
    });
  } catch (err) {
    return next(err);
  }
});

router.post('/toggle', requireAuth, async (req, res, next) => {
  try {
    const productId = Number(req.body?.productId);
    if (!Number.isInteger(productId) || productId <= 0) {
      return res.status(400).json({ error: 'A valid productId is required.' });
    }

    const email = String(req.user.email || '').toLowerCase();
    const product = await db.get('SELECT id FROM products WHERE id = ?', [productId]);
    if (!product) return res.status(404).json({ error: 'Product not found.' });

    const existing = await db.get(
      'SELECT id FROM wishlist WHERE LOWER(user_email) = ? AND product_id = ?',
      [email, productId]
    );

    const wished = !existing;
    if (existing) {
      await db.run('DELETE FROM wishlist WHERE id = ?', [existing.id]);
    } else {
      await db.run(
        'INSERT INTO wishlist (user_email, product_id) VALUES (?, ?) ON CONFLICT (user_email, product_id) DO NOTHING',
        [email, productId]
      );
    }

    const rows = await db.all(
      'SELECT product_id FROM wishlist WHERE LOWER(user_email) = ?',
      [email]
    );
    const productIds = rows.map(row => Number(row.product_id));

    await logApiCall('POST', '/api/wishlist/toggle', 200, 'Wishlist updated for signed-in user');
    return res.json({ wished, productIds });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
