// backend/middleware/auth.js
const jwt = require('jsonwebtoken');

function auth(req, res, next) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');

  // Expect "Authorization: Bearer <token>"
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Missing or invalid Authorization header' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.id, email: payload.email }; // attach to req for later use
    return next();
  } catch {
    return res.status(403).json({ message: 'Invalid or expired token' });
  }
}

module.exports = auth;
