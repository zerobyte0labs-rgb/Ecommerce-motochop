const express = require('express');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();

// GET /api/oauth/profile
// Header: Authorization: Bearer <OAUTH_ACCESS_TOKEN>  (token issued by the OAuth provider, e.g. Google)
// Provider access tokens are NOT our JWTs, so authMiddleware cannot verify them.
// We ask the provider's userinfo endpoint: if it accepts the token, the token is valid.
router.get('/profile', asyncHandler(async (req, res) => {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ success: false, message: 'Missing OAuth access token' });
  }
  const url = process.env.OAUTH_USERINFO_URL;
  if (!url) return res.status(500).json({ success: false, message: 'OAuth is not configured on the server' });

  const r = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!r.ok) return res.status(401).json({ success: false, message: 'Invalid or expired OAuth access token' });

  const info = await r.json();
  res.status(200).json({
    success: true,
    message: 'OAuth access token is valid',
    user: { sub: info.sub, name: info.name, email: info.email, picture: info.picture },
  });
}));

module.exports = router;
