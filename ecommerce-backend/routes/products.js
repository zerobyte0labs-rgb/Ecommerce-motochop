const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const auth = require('../middleware/authMiddleware');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();
const FIELDS = [
  'name', 'description', 'price', 'category', 'imageUrl', 'stock',
  'brand', 'cc', 'topSpeed', 'condition', 'engine', 'transmission', 'use', 'consumption', 'colors', 'rating', 'reviews', 'year', 'discount',
];
const pick = (body = {}) => Object.fromEntries(FIELDS.filter((k) => body[k] !== undefined).map((k) => [k, body[k]]));

function checkId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ success: false, message: 'Invalid product ID' });
  }
  next();
}
const notFound = (res) => res.status(404).json({ success: false, message: 'Product not found' });

// GET /api/products  (optional ?category=sport)
router.get('/', asyncHandler(async (req, res) => {
  const filter = req.query.category ? { category: String(req.query.category) } : {};
  const products = await Product.find(filter).sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: products.length, data: products });
}));

// GET /api/products/:id
router.get('/:id', checkId, asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return notFound(res);
  res.status(200).json({ success: true, data: product });
}));

// POST /api/products  (JWT)
router.post('/', auth, asyncHandler(async (req, res) => {
  const product = await Product.create(pick(req.body));
  res.status(201).json({ success: true, message: 'Product created', data: product });
}));

// PUT /api/products/:id  (JWT)
router.put('/:id', auth, checkId, asyncHandler(async (req, res) => {
  const updates = pick(req.body);
  if (!Object.keys(updates).length) {
    return res.status(400).json({ success: false, message: `Send at least one field: ${FIELDS.join(', ')}` });
  }
  const product = await Product.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
  if (!product) return notFound(res);
  res.status(200).json({ success: true, message: 'Product updated', data: product });
}));

// DELETE /api/products/:id  (JWT)
router.delete('/:id', auth, checkId, asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return notFound(res);
  res.status(200).json({ success: true, message: 'Product deleted' });
}));

module.exports = router;
