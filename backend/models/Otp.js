const mongoose = require('mongoose');

const otpSchema = new mongoose.Schema({
  email: { type: String, required: true },
  otp: { type: String, required: true },
  createdAt: { type: Date, expires: '5m', default: Date.now } // Auto-delete after 5 mins
});

module.exports = mongoose.model('Otp', otpSchema);
