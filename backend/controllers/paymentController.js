const Razorpay = require('razorpay');
const crypto = require('crypto');
const Payment = require('../models/Payment');
const User = require('../models/User');

const createOrder = async (req, res) => {
  try {
    const { planId, customAmount } = req.body;
    let amount = 0;
    
    // Convert to paise
    if (planId === 'basic') amount = 2999 * 100;
    else if (planId === 'pro') amount = 4999 * 100;
    else if (planId === 'elite') amount = 7999 * 100;
    else amount = (customAmount ? Number(customAmount) : 1000) * 100;

    // Check if using placeholder key
    if (process.env.RAZORPAY_KEY_ID === 'rzp_test_placeholder') {
      return res.json({
        orderId: 'mock_order_' + Date.now(),
        amount: amount,
        currency: 'INR',
        keyId: 'mock',
        plan: planId
      });
    }

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const options = {
      amount,
      currency: "INR",
      receipt: `rcpt_${req.user.id}_${Date.now()}`
    };

    const order = await razorpay.orders.create(options);
    
    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
      plan: planId
    });
  } catch (error) {
    console.error('Create Order Error:', error);
    res.status(500).json({ message: 'Error creating order' });
  }
};

const verifyPayment = async (req, res) => {
  try {
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature, planId, amount } = req.body;

    let isAuthentic = false;

    // Check if using mock flow
    if (razorpayOrderId.startsWith('mock_order_') && razorpayPaymentId.startsWith('mock_payment_')) {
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
      // Save payment
      const payment = new Payment({
        user: req.user.id,
        razorpayOrderId,
        razorpayPaymentId,
        razorpaySignature,
        amount,
        plan: planId,
        status: 'successful'
      });
      await payment.save();

      // Update user plan
      const user = await User.findById(req.user.id);
      if (["basic", "pro", "elite"].includes(planId)) {
        user.activePlan = planId;
        const exp = new Date();
        exp.setMonth(exp.getMonth() + 1);
        user.planExpiry = exp;
      }

      await user.save();

      res.json({ message: 'Payment verified successfully' });
    } else {
      res.status(400).json({ message: 'Invalid signature' });
    }
  } catch (error) {
    console.error('Verify Payment Error:', error);
    res.status(500).json({ message: 'Error verifying payment' });
  }
};

module.exports = { createOrder, verifyPayment };

const getPaymentHistory = async (req, res) => {
  try {
    const payments = await Payment.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { createOrder, verifyPayment, getPaymentHistory };
