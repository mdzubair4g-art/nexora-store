const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { db, logApiCall } = require('../db');
const { JWT_SECRET, requireAuth } = require('../middleware/auth');

const router = express.Router();

// Register new user
router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body || {};
    if (
      !email ||
      !password ||
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      password.length < 8 ||
      password.length > 128 ||
      !email.includes('@') ||
      !email.split('@')[1]?.includes('.')
    ) {
      await logApiCall('POST', '/api/auth/register', 400, 'Invalid registration input');
      return res.status(400).json({ error: 'Enter a valid email and a password between 8 and 128 characters.' });
    }

    const cleanEmail = email.toLowerCase().trim();
    const existing = await db.get('SELECT id FROM users WHERE LOWER(email) = ?', [cleanEmail]);
    if (existing) {
      await logApiCall('POST', '/api/auth/register', 409, 'Registration conflict');
      return res.status(409).json({ error: 'Email already registered. Please sign in.' });
    }

    const salt = bcrypt.genSaltSync(12);
    const passwordHash = bcrypt.hashSync(password, salt);
    const displayName = (typeof name === 'string' && name.trim()) ? name.trim().slice(0, 80) : cleanEmail.split('@')[0];

    const userId = await db.insertGetId(
      "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'shopper')",
      [displayName, cleanEmail, passwordHash]
    );

    const user = { id: userId, name: displayName, email: cleanEmail, role: 'shopper' };
    const token = jwt.sign(user, JWT_SECRET, { expiresIn: '7d' });

    await logApiCall('POST', '/api/auth/register', 201, 'User registered');
    return res.status(201).json({ user, token });
  } catch (err) {
    return next(err);
  }
});

// Login
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (
      !email ||
      !password ||
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      password.length < 8 ||
      password.length > 128 ||
      !email.includes('@') ||
      !email.split('@')[1]?.includes('.')
    ) {
      await logApiCall('POST', '/api/auth/login', 400, 'Missing credentials');
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const cleanEmail = email.toLowerCase().trim();
    const userRecord = await db.get('SELECT * FROM users WHERE LOWER(email) = ?', [cleanEmail]);
    if (!userRecord) {
      await logApiCall('POST', '/api/auth/login', 401, 'Invalid login credentials');
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const isValid = bcrypt.compareSync(password, userRecord.password_hash);
    if (!isValid) {
      await logApiCall('POST', '/api/auth/login', 401, 'Invalid login credentials');
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    if (userRecord.status === 'suspended') {
      await logApiCall('POST', '/api/auth/login', 403, 'Suspended user login rejected');
      return res.status(403).json({ error: 'This account has been suspended. Contact an administrator.' });
    }

    const user = {
      id: Number(userRecord.id),
      name: userRecord.name,
      email: userRecord.email,
      role: userRecord.role,
      status: userRecord.status || 'active'
    };
    const token = jwt.sign(user, JWT_SECRET, { expiresIn: '7d' });

    await logApiCall('POST', '/api/auth/login', 200, 'User authenticated');
    return res.json({ user, token });
  } catch (err) {
    return next(err);
  }
});

// Current user info
router.get('/me', requireAuth, async (req, res, next) => {
  try {
    const user = await db.get('SELECT id, name, email, role, status, created_at FROM users WHERE id = ?', [req.user.id]);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    await logApiCall('GET', '/api/auth/me', 200, 'Profile retrieved');
    return res.json({ user });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
