const Razorpay = require('razorpay');
const crypto = require('crypto');
const TrainerBooking = require('../models/TrainerBooking');

const createTrainerBookingOrder = async (req, res) => {
  try {
    const { amount } = req.body;
    let orderAmount = (amount ? Number(amount) : 1000) * 100;

    if (process.env.RAZORPAY_KEY_ID === 'rzp_test_placeholder') {
      return res.json({
        orderId: 'mock_trainer_order_' + Date.now(),
        amount: orderAmount,
        currency: 'INR',
        keyId: 'mock'
      });
    }

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const options = {
      amount: orderAmount,
      currency: "INR",
      receipt: `t_rcpt_${req.user.id}_${Date.now()}`
    };

    const order = await razorpay.orders.create(options);
    
    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID
    });
  } catch (error) {
    console.error('Create Trainer Booking Order Error:', error);
    res.status(500).json({ message: 'Error creating order' });
  }
};

const verifyTrainerBookingPayment = async (req, res) => {
  try {
    const { 
      razorpayOrderId, 
      razorpayPaymentId, 
      razorpaySignature, 
      trainerId, 
      date, 
      time, 
      duration, 
      sessionType, 
      amount 
    } = req.body;

    let isAuthentic = false;

    if (razorpayOrderId.startsWith('mock_trainer_order_') && razorpayPaymentId.startsWith('mock_payment_')) {
      isAuthentic = true;
    } else {
      const sign = razorpayOrderId + "|" + razorpayPaymentId;
      const expectedSign = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
        .update(sign.toString())
        .digest("hex");

      isAuthentic = expectedSign === razorpaySignature;
    }

    if (isAuthentic) {
      const booking = new TrainerBooking({
        user: req.user.id,
        trainer: trainerId,
        date,
        time,
        duration,
        sessionType,
        amount,
        paymentStatus: 'Completed',
        razorpayOrderId,
        status: 'Upcoming'
      });
      await booking.save();

      res.json({ message: 'Booking payment verified successfully', booking });
    } else {
      res.status(400).json({ message: 'Invalid signature' });
    }
  } catch (error) {
    console.error('Verify Trainer Booking Error:', error);
    res.status(500).json({ message: 'Error verifying payment' });
  }
};

const getUserTrainerBookings = async (req, res) => {
  try {
    const bookings = await TrainerBooking.find({ user: req.user.id }).populate('trainer', 'name title photo').sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching bookings' });
  }
};

const getAllTrainerBookings = async (req, res) => {
  try {
    const bookings = await TrainerBooking.find().populate('user', 'name email').populate('trainer', 'name title').sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching all bookings' });
  }
};

module.exports = {
  createTrainerBookingOrder,
  verifyTrainerBookingPayment,
  getUserTrainerBookings,
  getAllTrainerBookings
};
