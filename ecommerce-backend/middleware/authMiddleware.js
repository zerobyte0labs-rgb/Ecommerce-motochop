const jwt = require('jsonwebtoken');

// Expects:  Authorization: Bearer <JWT_TOKEN>
module.exports = function authMiddleware(req, res, next) {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ success: false, message: 'Authentication required: missing Bearer token' });
  }
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET); // checks signature + expiry
    next();
  } catch {
    res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
};
