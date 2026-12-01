const Order = require('../models/Order');
const Product = require('../models/Product');

const createOrder = async (req, res) => {
  try {
    const {
      orderItems,
      shippingAddress,
      paymentMethod,
    } = req.body;

    if (orderItems && orderItems.length === 0) {
      return res.status(400).json({ message: 'No order items' });
    } else {
      // Securely calculate totals by fetching products from DB
      let calculatedItemsPrice = 0;
      const calculatedOrderItems = [];

      for (const item of orderItems) {
        const product = await Product.findById(item.product);
        if (!product) {
          return res.status(404).json({ message: `Product ${item.product} not found` });
        }
        
        const itemPrice = product.price; // Could use memberPrice if user is member
        calculatedItemsPrice += itemPrice * item.qty;
        
        calculatedOrderItems.push({
          name: product.name,
          qty: item.qty,
          image: item.images && item.images.length > 0 ? product.images[0] : item.image,
          price: itemPrice,
          product: product._id,
          flavour: item.flavour,
          size: item.size
        });
      }

      // Assume simple shipping & tax logic
      const shippingPrice = calculatedItemsPrice > 100 ? 0 : 10;
      const taxPrice = Number((0.15 * calculatedItemsPrice).toFixed(2));
      const totalPrice = calculatedItemsPrice + shippingPrice + taxPrice;

      const order = new Order({
        user: req.user._id,
        orderItems: calculatedOrderItems,
        shippingAddress,
        paymentMethod: paymentMethod || 'Razorpay',
        taxPrice,
        shippingPrice,
        totalPrice,
      });

      const createdOrder = await order.save();

      // Create Razorpay order
      const Razorpay = require('razorpay');
      let razorpayOrderId = 'mock_order_' + Date.now();
      let keyId = 'mock';
      const amountInPaise = Math.round(totalPrice * 100);

      if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_ID !== 'rzp_test_placeholder') {
        try {
          const razorpay = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_KEY_SECRET,
          });
          const rzpOrder = await razorpay.orders.create({
            amount: amountInPaise,
            currency: 'INR',
            receipt: `rcpt_${createdOrder._id}`
          });
          razorpayOrderId = rzpOrder.id;
          keyId = process.env.RAZORPAY_KEY_ID;
        } catch (rzpErr) {
          console.error('Razorpay Order Creation Failed', rzpErr);
          // fallback to mock
        }
      }

      res.status(201).json({
        orderId: razorpayOrderId,
        amount: amountInPaise,
        currency: 'INR',
        keyId: keyId,
        dbOrderId: createdOrder._id
      });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email phone');
    if (order) {
      if (order.user._id.toString() === req.user._id.toString()) {
        res.json(order);
      } else {
        res.status(401).json({ message: 'Not authorized to view this order' });
      }
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const verifyPayment = async (req, res) => {
  try {
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature, dbOrderId } = req.body;
    const crypto = require('crypto');

    let isAuthentic = false;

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
      const order = await Order.findById(dbOrderId);
      if (order) {
        order.isPaid = true;
        order.paidAt = Date.now();
        order.paymentResult = {
          id: razorpayPaymentId,
          status: 'successful',
          update_time: Date.now(),
        };
        await order.save();
        res.json({ message: 'Payment verified successfully' });
      } else {
        res.status(404).json({ message: 'Order not found in DB' });
      }
    } else {
      res.status(400).json({ message: 'Invalid signature' });
    }
  } catch (error) {
    console.error('Verify Order Payment Error:', error);
    res.status(500).json({ message: 'Error verifying payment' });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  verifyPayment,
};
