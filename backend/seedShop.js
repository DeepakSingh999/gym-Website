require('dotenv').config({ path: __dirname + '/.env' });
const mongoose = require('mongoose');
const Product = require('./models/Product');

const seedProducts = [
  {
    name: 'Iron Forge 100% Whey Protein Isolate',
    brand: 'Iron Forge',
    category: 'Protein',
    description: 'Premium quality whey protein isolate designed for rapid muscle recovery and growth.',
    ingredients: 'Whey Protein Isolate, Cocoa Powder, Natural and Artificial Flavors, Sucralose, Soy Lecithin.',
    nutritionFacts: 'Calories: 120, Protein: 25g, Carbs: 2g, Fat: 1g',
    flavours: ['Chocolate', 'Vanilla', 'Strawberry', 'Cookies & Cream'],
    sizes: ['2 lbs', '5 lbs'],
    price: 49.99,
    memberPrice: 42.99,
    discount: 0,
    stock: 100,
    images: ['/images/products/whey.jpg'],
    rating: 4.8,
    numReviews: 120,
    isBestSeller: true,
    trainerPick: {
      name: 'John Doe',
      title: 'Head Coach',
      recommendation: 'The cleanest protein I have used, perfect for post-workout recovery.',
    },
  },
  {
    name: 'Explosion Pre-Workout',
    brand: 'Iron Forge',
    category: 'Pre-Workout',
    description: 'Extreme energy and focus for intense workouts.',
    ingredients: 'Caffeine, Beta-Alanine, L-Citrulline, Creatine Monohydrate.',
    nutritionFacts: 'Calories: 5, Carbs: 1g, Caffeine: 300mg',
    flavours: ['Fruit Punch', 'Blue Raspberry', 'Watermelon'],
    sizes: ['30 Servings', '60 Servings'],
    price: 34.99,
    memberPrice: 29.99,
    discount: 5,
    stock: 150,
    images: ['/images/products/preworkout.jpg'],
    rating: 4.6,
    numReviews: 85,
    isBestSeller: true,
  },
  {
    name: 'Titan Mass Gainer',
    brand: 'Iron Forge',
    category: 'Mass Gainer',
    description: 'High-calorie shake to support massive gains in strength and size.',
    ingredients: 'Maltodextrin, Whey Protein Concentrate, Calcium Caseinate, Cocoa Powder.',
    nutritionFacts: 'Calories: 1250, Protein: 50g, Carbs: 250g, Fat: 5g',
    flavours: ['Chocolate', 'Vanilla'],
    sizes: ['5 lbs', '10 lbs'],
    price: 59.99,
    memberPrice: 51.99,
    discount: 0,
    stock: 60,
    images: ['/images/products/massgainer.jpg'],
    rating: 4.5,
    numReviews: 45,
    isBestSeller: false,
  },
  {
    name: 'Pure Creatine Monohydrate',
    brand: 'Iron Forge',
    category: 'Creatine',
    description: '100% pure micronized creatine monohydrate to increase strength and performance.',
    ingredients: 'Creatine Monohydrate.',
    nutritionFacts: 'Creatine: 5g per serving',
    flavours: ['Unflavored'],
    sizes: ['300g', '600g'],
    price: 24.99,
    memberPrice: 19.99,
    discount: 0,
    stock: 200,
    images: ['/images/products/creatine.jpg'],
    rating: 4.9,
    numReviews: 250,
    isBestSeller: true,
  },
  {
    name: 'Daily Essentials Multi-Vitamin',
    brand: 'Iron Forge',
    category: 'Vitamins',
    description: 'Complete multi-vitamin complex tailored for active individuals.',
    ingredients: 'Vitamin A, C, D, E, K, B-Complex, Calcium, Magnesium, Zinc.',
    nutritionFacts: 'Refer to label for detailed daily values.',
    flavours: ['Unflavored'],
    sizes: ['60 Capsules', '120 Capsules'],
    price: 19.99,
    memberPrice: 15.99,
    discount: 0,
    stock: 300,
    images: ['/images/products/vitamins.jpg'],
    rating: 4.7,
    numReviews: 60,
    isBestSeller: false,
  },
  {
    name: 'Iron Forge Pro Shaker Bottle',
    brand: 'Iron Forge',
    category: 'Accessories',
    description: 'Durable, leak-proof shaker bottle with a wire whisk.',
    ingredients: 'BPA-Free Plastic.',
    nutritionFacts: 'N/A',
    flavours: ['Black/Red', 'Clear/Blue', 'All Black'],
    sizes: ['28 oz'],
    price: 9.99,
    memberPrice: 7.99,
    discount: 0,
    stock: 500,
    images: ['/images/products/shaker.jpg'],
    rating: 4.5,
    numReviews: 400,
    isBestSeller: true,
  },
  {
    name: 'Ultimate Starter Combo',
    brand: 'Iron Forge',
    category: 'Combo',
    description: 'Get everything you need to start your fitness journey: Whey Protein, Pre-Workout, and a Shaker Bottle at a discounted price.',
    ingredients: 'See individual products.',
    nutritionFacts: 'See individual products.',
    flavours: ['Assorted'],
    sizes: ['Standard'],
    price: 89.99,
    memberPrice: 79.99,
    discount: 10,
    stock: 50,
    images: ['/images/products/combo.jpg'],
    rating: 5.0,
    numReviews: 15,
    isBestSeller: false,
    trainerPick: {
      name: 'Sarah Connor',
      title: 'Fitness Expert',
      recommendation: 'The perfect combo for any beginner aiming for serious results.',
    }
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected for seeding shop...');

    await Product.deleteMany({});
    console.log('Cleared existing products');

    await Product.insertMany(seedProducts);
    console.log('Shop seeded successfully');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding shop:', error);
    process.exit(1);
  }
};

seedDB();
