const express = require('express');
const crypto = require('node:crypto');
const { db, logApiCall } = require('../db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

function formatOrder(o) {
  return {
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
    date: new Date(o.created_at).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  };
}

// Create a demo order. Prices, stock, and coupon discounts are recalculated on the server.
router.post('/', requireAuth, async (req, res, next) => {
  try {
    const {
      items,
      couponCode,
      paymentMethod,
      paymentId,
      shippingAddress,
      city,
      state,
      pincode
    } = req.body || {};

    if (!Array.isArray(items) || items.length === 0 || items.length > 25) {
      return res.status(400).json({ error: 'Add between 1 and 25 items to your order.' });
    }

    const email = String(req.user.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'A valid contact email is required.' });
    }

    const methods = {
      upi: 'Demo UPI Simulation (No Real Charge)',
      card: 'Demo Card Simulation (No Real Charge)',
      cod: 'Demo Cash on Delivery (Sample Order)'
    };
    if (!methods[paymentMethod]) {
      return res.status(400).json({ error: 'Choose a supported demo payment method.' });
    }

    if (typeof shippingAddress !== 'string' || !shippingAddress.trim() || shippingAddress.length > 500) {
      return res.status(400).json({ error: 'Enter a valid delivery address.' });
    }
    if (!/^\d{6}$/.test(String(pincode || ''))) {
      return res.status(400).json({ error: 'Enter a valid 6-digit PIN code.' });
    }

    if (paymentMethod !== 'cod' && (typeof paymentId !== 'string' || !paymentId.startsWith('demo_pay_'))) {
      return res.status(400).json({ error: 'Complete the demo payment simulation before placing this sample order.' });
    }

    const orderRecord = await db.transaction(async (tx) => {
      const normalizedItems = [];
      const prevStockMap = new Map();
      let subtotal = 0;

      for (const item of items) {
        const productId = Number(item?.id);
        const qty = Number(item?.qty);

        if (!Number.isInteger(productId) || productId <= 0 || !Number.isInteger(qty) || qty <= 0 || qty > 25) {
          const error = new Error('One of the cart items has an invalid product or quantity.');
          error.status = 400;
          throw error;
        }

        const product = await tx.get(
          'SELECT id, sku, title, brand, price, mrp, image, variants_json, stock FROM products WHERE id = ?',
          [productId]
        );

        if (!product) {
          const error = new Error('A product in your cart is no longer available.');
          error.status = 404;
          throw error;
        }

        if (Number(product.stock) < qty) {
          const error = new Error('Not enough demo stock is available for ' + product.title + '.');
          error.status = 409;
          throw error;
        }

        let variants = ['Standard'];
        try {
          variants = JSON.parse(product.variants_json || '["Standard"]');
        } catch {
          variants = ['Standard'];
        }

        const requestedVariant = typeof item.variant === 'string' ? item.variant : '';
        const variant = variants.includes(requestedVariant) ? requestedVariant : (variants[0] || 'Standard');
        subtotal += Number(product.price) * qty;

        prevStockMap.set(Number(product.id), Number(product.stock));
        normalizedItems.push({
          id: Number(product.id),
          sku: product.sku || '',
          title: product.title,
          brand: product.brand,
          price: Number(product.price),
          mrp: Number(product.mrp),
          image: product.image,
          variant,
          qty
        });
      }

      let discount = 0;
      const cleanCouponCode = typeof couponCode === 'string' ? couponCode.trim().toUpperCase() : '';
      if (cleanCouponCode) {
        const coupon = await tx.get(
          'SELECT * FROM coupons WHERE code = ? AND active = 1',
          [cleanCouponCode]
        );

        if (!coupon) {
          const error = new Error('The selected coupon is invalid or inactive.');
          error.status = 400;
          throw error;
        }
        if (subtotal < Number(coupon.min_order || 0)) {
          const error = new Error('This coupon does not meet the minimum order amount.');
          error.status = 400;
          throw error;
        }

        discount = Math.round((subtotal * Number(coupon.discount_percent)) / 100);
        if (coupon.max_discount && discount > Number(coupon.max_discount)) {
          discount = Number(coupon.max_discount);
        }
      }

      const totalAmount = Math.max(0, subtotal - discount);
      const orderId = 'NX-DEMO-' + crypto.randomInt(100000, 1000000);
      const paymentStatus = paymentMethod === 'cod' ? 'DEMO_COD_RECORDED' : 'DEMO_SIMULATED';
      const safePaymentId = paymentMethod === 'cod' || typeof paymentId !== 'string'
        ? null
        : paymentId.slice(0, 100);

      const insertedId = await tx.insertGetId(
        `INSERT INTO orders (
          order_id, user_id, user_email, items_json, subtotal, discount,
          total_amount, payment_method, payment_status, payment_id,
          shipping_address, city, state, pincode, status, tracking_stage
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Demo Confirmed', 'Sample Order Recorded')`,
        [
          orderId,
          req.user.id || null,
          email,
          JSON.stringify(normalizedItems),
          subtotal,
          discount,
          totalAmount,
          methods[paymentMethod],
          paymentStatus,
          safePaymentId,
          shippingAddress.trim(),
          String(city || '').slice(0, 100),
          String(state || '').slice(0, 100),
          String(pincode)
        ]
      );

      for (const item of normalizedItems) {
        const update = await tx.run(
          'UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?',
          [item.qty, item.id, item.qty]
        );
        if (Number(update.changes) !== 1) {
          const error = new Error('Stock changed while the order was being placed. Please review your cart.');
          error.status = 409;
          throw error;
        }
        const prevStock = prevStockMap.get(item.id) ?? item.qty;
        const nextStock = Math.max(0, prevStock - item.qty);
        await tx.run(
          `INSERT INTO inventory_logs (product_id, sku, product_title, previous_stock, new_stock, delta, reason, changed_by)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [item.id, item.sku || `NX-${item.id}`, item.title, prevStock, nextStock, -item.qty, `Demo order ${orderId}`, email]
        );
      }

      return tx.get('SELECT * FROM orders WHERE id = ?', [insertedId]);
    });

    await logApiCall('POST', '/api/orders', 201, `Demo order ${orderRecord.order_id} created`);
    return res.status(201).json(formatOrder(orderRecord));
  } catch (err) {
    if (err.status) {
      await logApiCall('POST', '/api/orders', err.status, err.message);
      return res.status(err.status).json({ error: err.message });
    }
    return next(err);
  }
});

// Customers can only read their own demo order history.
router.get('/', requireAuth, async (req, res, next) => {
  try {
    const rows = await db.all(
      'SELECT * FROM orders WHERE LOWER(user_email) = ? ORDER BY id DESC',
      [String(req.user.email || '').toLowerCase()]
    );

    const orders = rows.map(formatOrder);
    await logApiCall('GET', '/api/orders', 200, `${orders.length} customer demo orders`);
    return res.json({ count: orders.length, orders });
  } catch (err) {
    return next(err);
  }
});

router.get('/:orderId', requireAuth, async (req, res, next) => {
  try {
    const row = await db.get(
      'SELECT * FROM orders WHERE order_id = ? AND LOWER(user_email) = ?',
      [req.params.orderId, String(req.user.email || '').toLowerCase()]
    );

    if (!row) {
      await logApiCall('GET', '/api/orders/' + req.params.orderId, 404, 'Order not found for current user');
      return res.status(404).json({ error: 'Order not found' });
    }

    return res.json(formatOrder(row));
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
