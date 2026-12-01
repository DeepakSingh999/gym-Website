const mongoose = require('mongoose');

const trainerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  photo: { type: String },
  title: { type: String },
  experience: { type: String },
  rating: { type: Number, default: 0 },
  clientCount: { type: String },
  bio: { type: String },
  specializations: [{ type: String }],
  certifications: [{ type: String }],
  philosophy: { type: String },
  pricePerSession: { type: Number, required: true },
  availableSlots: [{
    day: { type: String },
    slots: [{ type: String }]
  }],
  status: { type: String, default: 'Active' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Trainer', trainerSchema);
