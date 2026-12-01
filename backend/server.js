require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const adminRoutes = require('./routes/adminRoutes'); // Will implement later
const trainerRoutes = require('./routes/trainerRoutes');
const trainerBookingRoutes = require('./routes/trainerBookingRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const wishlistRoutes = require('./routes/wishlistRoutes');

const app = express();
app.use((req, res, next) => { console.log(req.method, req.url); next(); });

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use((req, res, next) => { console.log(`${req.method} ${req.url}`); next(); });

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/trainers', trainerRoutes);
app.use('/api/trainer-bookings', trainerBookingRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/wishlist', wishlistRoutes);

app.get('/', (req, res) => {
  res.send('Iron Forge API is running...');
});

const PORT = process.env.PORT || 5005;

// Database connection is handled by api/index.js for Vercel Serverless

if (!process.env.VERCEL) {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ironforge';
  mongoose.connect(uri)
    .then(() => console.log('MongoDB connected'))
    .catch((err) => {
      console.warn('Atlas MongoDB failed, falling back to local MongoDB:', err.message);
      mongoose.connect('mongodb://127.0.0.1:27017/ironforge')
        .then(() => console.log('Local MongoDB connected'))
        .catch(localErr => console.error('Local MongoDB error', localErr));
    });
    
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
