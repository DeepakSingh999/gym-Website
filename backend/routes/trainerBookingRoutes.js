const express = require('express');
const router = express.Router();
const { 
  createTrainerBookingOrder, 
  verifyTrainerBookingPayment, 
  getUserTrainerBookings, 
  getAllTrainerBookings 
} = require('../controllers/trainerBookingController');
const { protect, admin } = require('../middlewares/authMiddleware');

router.post('/create-order', protect, createTrainerBookingOrder);
router.post('/verify-payment', protect, verifyTrainerBookingPayment);
router.get('/my-bookings', protect, getUserTrainerBookings);
router.get('/all-bookings', protect, admin, getAllTrainerBookings);

module.exports = router;
