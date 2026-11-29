// Sends errors from async route handlers to the error handler (Express 4 does not do it alone).
module.exports = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
