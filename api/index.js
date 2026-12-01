const app = require('../backend/server.js');
const mongoose = require('mongoose');

let cached = global.mongoose;
if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

module.exports = async (req, res) => {
  if (!cached.promise) {
    console.log('Connecting to MongoDB from api/index.js...');
    cached.promise = mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    }).then((m) => {
      console.log('MongoDB Connected in Serverless');
      return m;
    });
  }
  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    return res.status(500).json({ error: 'MongoDB connection failed', details: e.message });
  }

  // Forward to Express App
  return app(req, res);
};
