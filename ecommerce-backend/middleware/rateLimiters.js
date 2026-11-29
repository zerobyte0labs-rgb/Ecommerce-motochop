const rateLimit = require('express-rate-limit');

const make = (limit, message) =>
  rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes bark
    limit,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message },
  });

exports.apiLimiter = make(100, 'Too many requests, please try again in 15 minutes');
exports.loginLimiter = make(5, 'Too many login attempts, please try again in 15 minutes');
