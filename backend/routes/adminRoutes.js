const express = require('express');
const router = express.Router();
const { getUsers, getPayments } = require('../controllers/adminController');
const { protect, admin } = require('../middlewares/authMiddleware');

router.get('/users', protect, admin, getUsers);
router.get('/payments', protect, admin, getPayments);

module.exports = router;
