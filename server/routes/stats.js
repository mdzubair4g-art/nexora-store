const express = require('express');
const { db } = require('../db');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

// GET database statistics and live traffic logs (admin only)
router.get('/', requireAuth, requireRole('admin'), async (req, res, next) => {
  try {
    const prodRow = await db.get('SELECT COUNT(*) AS count FROM products');
    const userRow = await db.get('SELECT COUNT(*) AS count FROM users');
    const orderRow = await db.get('SELECT COUNT(*) AS count FROM orders');
    const reviewRow = await db.get('SELECT COUNT(*) AS count FROM reviews');
    const logs = await db.all('SELECT * FROM api_logs ORDER BY id DESC LIMIT 25');

    res.json({
      engine: db.engineName,
      counts: {
        products: Number(prodRow?.count || 0),
        users: Number(userRow?.count || 0),
        orders: Number(orderRow?.count || 0),
        reviews: Number(reviewRow?.count || 0)
      },
      logs: logs.map(l => ({
        id: Number(l.id),
        method: l.method,
        endpoint: l.endpoint,
        statusCode: Number(l.status_code),
        details: l.details,
        timestamp: new Date(l.created_at).toLocaleTimeString()
      }))
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
