const express = require('express');
const router = express.Router();
const { sendOtp, verifyOtp, registerUser, loginUser, verifyLoginOtp, getUserProfile } = require('../controllers/authController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/send-otp', sendOtp);
router.post('/verify-otp', verifyOtp);
router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/login-verify', verifyLoginOtp);
router.get('/profile', protect, getUserProfile);

module.exports = router;
