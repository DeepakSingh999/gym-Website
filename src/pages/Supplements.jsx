import React, { useState, useEffect } from 'react';
import { Search, Filter, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const CATEGORIES = ['ALL', 'PROTEIN', 'PRE-WORKOUT', 'CREATINE', 'VITAMINS', 'ACCESSORIES', 'COMBO'];

const MOCK_PRODUCTS = [
  {
    id: 6,
    name: "Iron Forge Premium Whey Protein",
    brand: "Iron Forge",
    price: "3499",
    originalPrice: "4999",
    memberPrice: "2999",
    desc: "25g of pure isolate protein per scoop for maximum recovery.",
    image: '/protein_whey.jpg',
    category: 'PROTEIN',
    badges: ['Best Seller'],
    rating: 5,
    reviews: 124,
  },
  {
    id: 7,
    name: "Iron Forge Explosive Pre-Workout",
    brand: "Iron Forge",
    price: "2499",
    originalPrice: "3499",
    desc: "Insane energy, laser focus, and skin-tearing pumps.",
    image: '/protein_preworkout.jpg',
    category: 'PRE-WORKOUT',
    badges: ['New'],
    rating: 4.8,
    reviews: 89,
  },
  {
    id: 8,
    name: "Iron Forge Mega Mass Gainer",
    brand: "Iron Forge",
    price: "4499",
    originalPrice: "6499",
    memberPrice: "3999",
    desc: "Packed with 1200 calories to help you pack on serious size.",
    image: '/protein_massgainer.jpg',
    category: 'PROTEIN',
    rating: 4.5,
    reviews: 56,
  },
  {
    id: 9,
    name: "Micronized Creatine Monohydrate",
    brand: "Optimum Nutrition",
    price: "1499",
    originalPrice: "1999",
    desc: "Pure unflavored creatine for muscle strength and size.",
    image: 'https://via.placeholder.com/300x300?text=Creatine',
    category: 'CREATINE',
    badges: ['Best Seller'],
    rating: 4.9,
    reviews: 210,
  }
];

const Supplements = () => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/api/products');
        if (response.ok) {
          const data = await response.json();
          // Map MongoDB schema to Frontend schema
          const mappedData = data.map(p => ({
            ...p,
            id: p._id,
            image: p.images && p.images.length > 0 ? p.images[0] : null,
            reviews: p.numReviews,
            originalPrice: p.price + (p.discount || 0), // compute if needed
            badges: p.isBestSeller ? ['BEST SELLER'] : [],
            category: p.category ? p.category.toUpperCase() : ''
          }));
          setProducts(mappedData);
        } else {
          setProducts(MOCK_PRODUCTS);
        }
      } catch (error) {
        setProducts(MOCK_PRODUCTS);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    if (!user) {
      navigate('/login');
      return;
    }
    addToCart(product, null);
  };

  const filteredProducts = products
    .filter(p => activeCategory === 'ALL' || p.category === activeCategory)
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.brand?.toLowerCase().includes(searchQuery.toLowerCase()));

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return parseFloat(a.price) - parseFloat(b.price);
    if (sortBy === 'price-high') return parseFloat(b.price) - parseFloat(a.price);
    return 0; // 'featured' keeps original order
  });

  const bestSellers = sortedProducts.filter(p => p.badges?.includes('Best Seller'));
  const trainersPicks = sortedProducts.slice(0, 3); // Just mock data for trainer picks
  const memberExclusive = sortedProducts.filter(p => p.memberPrice);

  return (
    <div className="py-20 px-6 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-black uppercase mb-4 text-white">
            Supplements <span className="text-[#e5a755]">& Gear</span>
          </h1>
          <div className="w-24 h-1 bg-[#e5a755] mx-auto mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Premium fuel for elite athletes. Discover our handpicked selection of top-tier supplements.
          </p>
        </div>

        {/* Tools Section (Search, Categories, Sort) */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12 items-center justify-between">
          {/* Search Bar */}
          <div className="relative w-full lg:w-1/3">
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#111111] border border-gray-800 rounded-lg py-3 pl-12 pr-4 text-white focus:outline-none focus:border-[#e5a755] transition-colors"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
          </div>

          {/* Categories Pill Bar */}
          <div className="flex gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 hide-scrollbar">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full whitespace-nowrap text-sm font-bold tracking-wider transition-colors duration-300 ${
                  activeCategory === category 
                    ? 'bg-[#e5a755] text-black' 
                    : 'bg-[#111111] text-gray-400 hover:bg-gray-800 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="relative w-full lg:w-auto">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full lg:w-48 bg-[#111111] border border-gray-800 rounded-lg py-3 pl-4 pr-10 text-white appearance-none focus:outline-none focus:border-[#e5a755] transition-colors"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={20} />
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#e5a755]"></div>
          </div>
        ) : (
          <div className="space-y-16">
            {/* BEST SELLERS SECTION */}
            {bestSellers.length > 0 && searchQuery === '' && activeCategory === 'ALL' && (
              <section>
                <div className="flex items-center gap-4 mb-6">
                  <h2 className="text-2xl font-black uppercase text-white">Best Sellers</h2>
                  <div className="h-px bg-gray-800 flex-grow"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {bestSellers.map(product => (
                    <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                  ))}
                </div>
              </section>
            )}

            {/* TRAINER'S PICKS SECTION */}
            {trainersPicks.length > 0 && searchQuery === '' && activeCategory === 'ALL' && (
              <section>
                <div className="flex items-center gap-4 mb-6">
                  <h2 className="text-2xl font-black uppercase text-white">Trainer's Picks</h2>
                  <div className="h-px bg-gray-800 flex-grow"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {trainersPicks.map(product => (
                    <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                  ))}
                </div>
              </section>
            )}

            {/* ALL PRODUCTS GRID */}
            <section>
              {searchQuery === '' && activeCategory === 'ALL' && (
                <div className="flex items-center gap-4 mb-6">
                  <h2 className="text-2xl font-black uppercase text-white">All Products</h2>
                  <div className="h-px bg-gray-800 flex-grow"></div>
                </div>
              )}
              {sortedProducts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {sortedProducts.map(product => (
                    <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <p className="text-gray-400 text-lg">No products found matching your criteria.</p>
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
};

export default Supplements;
