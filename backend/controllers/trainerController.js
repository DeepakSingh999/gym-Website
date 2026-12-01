const Trainer = require('../models/Trainer');

const getTrainers = async (req, res) => {
  try {
    const trainers = await Trainer.find({ status: 'Active' });
    res.json(trainers);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching trainers', error: error.message });
  }
};

const getTrainerById = async (req, res) => {
  try {
    const trainer = await Trainer.findById(req.params.id);
    if (!trainer) return res.status(404).json({ message: 'Trainer not found' });
    res.json(trainer);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching trainer', error: error.message });
  }
};

const createTrainer = async (req, res) => {
  try {
    const newTrainer = new Trainer(req.body);
    const savedTrainer = await newTrainer.save();
    res.status(201).json(savedTrainer);
  } catch (error) {
    res.status(500).json({ message: 'Error creating trainer', error: error.message });
  }
};

module.exports = {
  getTrainers,
  getTrainerById,
  createTrainer
};
