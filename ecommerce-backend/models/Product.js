const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    // Required by the assignment
    name: { type: String, required: [true, 'Name is required'], trim: true, maxlength: 120 },
    description: { type: String, required: [true, 'Description is required'], trim: true },
    price: { type: Number, required: [true, 'Price is required'], min: [0, 'Price cannot be negative'] },
    category: { type: String, required: [true, 'Category is required'], trim: true },
    imageUrl: { type: String, default: '', trim: true },
    stock: { type: Number, default: 0, min: [0, 'Stock cannot be negative'] },

    // Optional extra fields used by the React shop (filters, specs)
    brand: { type: String, default: '', trim: true },
    cc: { type: Number, default: 0, min: 0 },
    topSpeed: { type: Number, default: 0, min: 0 },
    condition: { type: String, default: 'New', trim: true },
    engine: { type: String, default: 'Gasoline', trim: true },
    transmission: { type: String, default: 'Manual', trim: true },
    use: { type: String, default: 'City', trim: true },
    consumption: { type: Number, default: 0, min: 0 },
    colors: { type: [String], default: [] },
    rating: { type: Number, default: 4, min: 0, max: 5 },
    reviews: { type: Number, default: 0, min: 0 },
    year: { type: Number, default: 2025 },
    discount: { type: Number, default: 0, min: 0, max: 90 },
  },
  { timestamps: true, toJSON: { versionKey: false } }
);

module.exports = mongoose.model('Product', productSchema);