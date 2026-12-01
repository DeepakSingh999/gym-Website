import { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Shop = () => {
  const [selectedColors, setSelectedColors] = useState({});
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const gearProducts = [
    {
      id: 1,
      name: "Iron Forge Classic T-Shirt",
      price: "24.99",
      desc: "Breathable athletic wear with our bold logo.",
      colors: [
        { name: 'Black', hex: '#111', image: '/tshirt.jpg' },
        { name: 'White', hex: '#fff', image: '/tshirt_white.jpg' },
        { name: 'Red', hex: '#ff3b3b', image: '/tshirt_red.jpg' },
      ]
    },
    {
      id: 4,
      name: "Iron Forge Pro Track Jacket",
      price: "54.99",
      desc: "Premium athletic jacket for warming up and cooling down.",
      colors: [
        { name: 'Black', hex: '#111', image: '/jacket_black.jpg' },
        { name: 'Grey', hex: '#555', image: '/jacket_grey.jpg' },
        { name: 'Red', hex: '#ff3b3b', image: '/jacket_red.jpg' },
      ]
    },
    {
      id: 2,
      name: "Iron Forge Metal Bottle",
      price: "19.99",
      desc: "Keep your drinks ice cold during the toughest workouts.",
      colors: [
        { name: 'Matte Black', hex: '#222', image: '/bottle.jpg' },
        { name: 'Silver', hex: '#ccc', image: '/bottle_silver.jpg' },
        { name: 'Red', hex: '#ff3b3b', image: '/bottle_red.jpg' },
      ]
    },
    {
      id: 3,
      name: "Gemini AI Gym Member Badge",
      price: "9.99",
      desc: "Limited edition AI-powered member pin.",
      colors: [
        { name: 'Antique Gold', hex: '#c5a059', image: '/badge.jpg' },
        { name: 'Silver', hex: '#e0e0e0', image: '/badge_silver.jpg' },
        { name: 'Bronze', hex: '#cd7f32', image: '/badge_bronze.jpg' },
      ]
    },
    {
      id: 5,
      name: "Heavy Duty Leather Lifting Belt",
      price: "45.00",
      desc: "Provides ultimate core support for heavy lifts.",
      colors: [
        { name: 'Classic Brown', hex: '#8B4513', image: '/belt_brown.jpg' },
        { name: 'Black', hex: '#111', image: '/belt_brown.jpg', cssFilter: 'grayscale(100%) brightness(40%) contrast(120%)' },
        { name: 'Red', hex: '#ff3b3b', image: '/belt_brown.jpg', cssFilter: 'sepia(100%) hue-rotate(330deg) saturate(400%) brightness(70%)' }
      ]
    }
  ];

  const handleColorSelect = (productId, colorName) => {
    setSelectedColors(prev => ({ ...prev, [productId]: colorName }));
  };

  const handleAddToCart = (product, currentColorObj) => {
    if (!user) {
      navigate('/login');
      return;
    }
    addToCart(product, currentColorObj);
  };

  return (
    <div className="py-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-6xl font-black uppercase mb-4">Iron Forge <span className="text-primary">Shop</span></h1>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Represent Iron Forge everywhere you go with our premium gear.
          </p>
        </div>

        {/* Promotional Advertisement Banner */}
        <div className="mb-16 rounded-2xl overflow-hidden border border-gray-800 relative group shadow-[0_0_30px_rgba(255,59,59,0.15)]">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10"></div>
          <img 
            src="/iron_forge_promo.jpg" 
            alt="Iron Forge Protein and Supplements" 
            className="w-full h-[400px] object-cover group-hover:scale-105 transition duration-700"
          />
          <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 md:p-12">
            <h2 className="text-4xl md:text-5xl font-black uppercase mb-2 text-white drop-shadow-lg">Fuel Your Strength</h2>
            <p className="text-xl md:text-2xl text-primary font-bold uppercase tracking-wider mb-6">Premium Protein & Supplements</p>
            <Link to="/supplements" className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-md font-bold uppercase tracking-wider transition w-max">
              Shop Supplements
            </Link>
          </div>
        </div>

        {/* Gear Grid */}
        <h2 className="text-3xl font-black uppercase mb-8 border-l-4 border-primary pl-4">Apparel & Gear</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {gearProducts.map(product => {
            const currentColorObj = product.colors.find(c => c.name === (selectedColors[product.id] || product.colors[0].name));
            
            return (
              <div key={product.id} className="bg-dark-lighter rounded-xl overflow-hidden border border-gray-800 flex flex-col group">
                <div className="h-80 relative overflow-hidden bg-white">
                  <img 
                    src={currentColorObj.image} 
                    alt={`${product.name} - ${currentColorObj.name}`} 
                    className="w-full h-full object-contain group-hover:scale-105 transition duration-500"
                    style={currentColorObj.cssFilter ? { filter: currentColorObj.cssFilter } : {}}
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow relative z-20">
                  <h3 className="text-2xl font-bold uppercase mb-2 group-hover:text-primary transition">{product.name}</h3>
                  <p className="text-gray-400 mb-4 text-sm">{product.desc}</p>
                  
                  {/* Color Selector */}
                  <div className="mb-6 flex-grow">
                    <p className="text-sm text-gray-300 font-semibold mb-2">Color: <span className="text-white">{currentColorObj.name}</span></p>
                    <div className="flex gap-3">
                      {product.colors.map(color => (
                        <button
                          key={color.name}
                          onClick={() => handleColorSelect(product.id, color.name)}
                          className={`w-8 h-8 rounded-full border-2 transition ${currentColorObj.name === color.name ? 'border-primary scale-110' : 'border-gray-600 hover:border-gray-400'}`}
                          style={{ backgroundColor: color.hex }}
                          title={color.name}
                        />
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-2xl font-black">₹{product.price}</span>
                    <button 
                      onClick={() => handleAddToCart(product, currentColorObj)}
                      className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-md font-bold uppercase tracking-wider transition"
                    >
                      <ShoppingCart size={18} /> Add
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Shop;
