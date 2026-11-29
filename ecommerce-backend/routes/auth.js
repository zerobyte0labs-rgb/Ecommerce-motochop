const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const asyncHandler = require('../middleware/asyncHandler');
const { loginLimiter } = require('../middleware/rateLimiters');

const router = express.Router();
const EMAIL_RE = /^\S+@\S+\.\S+$/;

// POST /api/auth/register
router.post('/register', asyncHandler(async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'name, email and password are required' });
  }
  if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ success: false, message: 'name, email and password must be text' });
  }
  if (!EMAIL_RE.test(email)) return res.status(400).json({ success: false, message: 'Invalid email address' });
  if (password.length < 6) return res.status(400).json({ success: false, message: 'Password must have at least 6 characters' });

  if (await User.findOne({ email: email.toLowerCase() })) {
    return res.status(409).json({ success: false, message: 'Email is already registered' });
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, passwordHash });
  res.status(201).json({ success: true, message: 'User registered', data: user });
}));

// POST /api/auth/login  (5 requests / 15 min / IP)
router.post('/login', loginLimiter, asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
    return res.status(400).json({ success: false, message: 'email and password are required' });
  }
  const user = await User.findOne({ email: email.toLowerCase() });
  const ok = user && (await bcrypt.compare(password, user.passwordHash));
  if (!ok) return res.status(401).json({ success: false, message: 'Invalid email or password' }); // same message for both cases

  const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1h',
  });
  res.status(200).json({ success: true, message: 'Login successful', token, user });
}));

module.exports = router;
