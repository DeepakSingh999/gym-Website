const express = require('express');
const router = express.Router();
const { getTrainers, getTrainerById, createTrainer } = require('../controllers/trainerController');
const { protect, admin } = require('../middlewares/authMiddleware');

router.get('/', getTrainers);
router.get('/:id', getTrainerById);
router.post('/', protect, admin, createTrainer);

module.exports = router;
