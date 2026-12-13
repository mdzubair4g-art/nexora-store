const express = require('express');
const { db, logApiCall } = require('../db');

const router = express.Router();

// Demo newsletter subscription endpoint
router.post('/', async (req, res, next) => {
  try {
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    await db.run(
      'INSERT INTO newsletter_subscribers (email) VALUES (?) ON CONFLICT (email) DO NOTHING',
      [email]
    );

    await logApiCall('POST', '/api/newsletter', 201, 'Demo newsletter signup');
    return res.status(201).json({
      subscribed: true,
      mode: 'demo',
      message: 'Thanks! Your demo newsletter preference has been recorded (no marketing emails are sent).'
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
