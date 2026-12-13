const express = require('express');
const { db, logApiCall } = require('../db');

const router = express.Router();

// Validate and apply sample coupon
router.post('/apply', async (req, res, next) => {
  try {
    const { code, subtotal } = req.body || {};
    if (!code || typeof code !== 'string') {
      return res.status(400).json({ error: 'Coupon code is required.' });
    }

    const cleanCode = code.trim().toUpperCase();
    const coupon = await db.get('SELECT * FROM coupons WHERE code = ? AND active = 1', [cleanCode]);

    if (!coupon) {
      await logApiCall('POST', '/api/coupons/apply', 404, `Invalid code: ${cleanCode}`);
      return res.status(404).json({ error: `Code ${cleanCode} is invalid or inactive.` });
    }

    const orderSubtotal = Number(subtotal) || 0;
    if (orderSubtotal < Number(coupon.min_order || 0)) {
      await logApiCall('POST', '/api/coupons/apply', 400, `Min order ₹${coupon.min_order} required`);
      return res.status(400).json({
        error: `Coupon ${cleanCode} requires a minimum order of ₹${Number(coupon.min_order).toLocaleString('en-IN')}.`
      });
    }

    let discount = Math.round((orderSubtotal * Number(coupon.discount_percent)) / 100);
    if (coupon.max_discount && discount > Number(coupon.max_discount)) {
      discount = Number(coupon.max_discount);
    }

    await logApiCall('POST', '/api/coupons/apply', 200, `Applied: ${cleanCode} (-₹${discount})`);
    return res.json({
      valid: true,
      code: coupon.code,
      discountPercent: Number(coupon.discount_percent),
      discountAmount: discount,
      message: `Applied sample coupon ${coupon.code}: -₹${discount.toLocaleString('en-IN')}`
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
