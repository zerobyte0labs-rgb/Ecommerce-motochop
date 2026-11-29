module.exports = (err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, message: 'Invalid JSON body' });
  }
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ success: false, message: `Invalid value for "${err.path}"` });
  }
  if (err.code === 11000) {
    return res.status(409).json({ success: false, message: 'Duplicate value: resource already exists' });
  }
  console.error(err); // details stay in the server console only
  res.status(500).json({ success: false, message: 'Internal server error' });
};
