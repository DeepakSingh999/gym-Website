const Product = require('../models/Product');

const getProducts = async (req, res) => {
  try {
    if (req.query.debug === 'true') {
      return res.json({
        uri: process.env.MONGODB_URI ? process.env.MONGODB_URI.substring(0, 15) + '...' : 'undefined',
        readyState: require('mongoose').connection.readyState
      });
    }

    const { keyword, category, sort } = req.query;

    const query = {};
    if (keyword) {
      query.name = { $regex: keyword, $options: 'i' };
    }
    if (category) {
      query.category = category;
    }

    let mongooseQuery = Product.find(query);

    if (sort === 'price_asc') {
      mongooseQuery = mongooseQuery.sort({ price: 1 });
    } else if (sort === 'price_desc') {
      mongooseQuery = mongooseQuery.sort({ price: -1 });
    } else {
      mongooseQuery = mongooseQuery.sort({ createdAt: -1 });
    }

    const products = await mongooseQuery;
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getProducts,
  getProductById,
};
