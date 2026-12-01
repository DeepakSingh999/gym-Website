const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },
  memberId: { type: String, sparse: true, unique: true },
  photo: { type: String }, // Base64 encoded string
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  activePlan: { type: String, default: null }, // 'basic', 'pro', 'elite'
  planExpiry: { type: Date, default: null },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
