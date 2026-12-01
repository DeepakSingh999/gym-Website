const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  ingredients: { type: String },
  nutritionFacts: { type: String },
  flavours: [{ type: String }],
  sizes: [{ type: String }],
  price: { type: Number, required: true, default: 0 },
  memberPrice: { type: Number },
  discount: { type: Number, default: 0 },
  stock: { type: Number, required: true, default: 0 },
  images: [{ type: String }],
  rating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  isBestSeller: { type: Boolean, default: false },
  trainerPick: {
    name: { type: String },
    title: { type: String },
    recommendation: { type: String }
  }
}, {
  timestamps: true
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
