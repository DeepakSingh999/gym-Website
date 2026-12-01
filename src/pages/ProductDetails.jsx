import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, Star, Shield, Truck, RotateCcw } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const MOCK_PRODUCT = {
  id: "6", // Fallback if API fails
  name: "Iron Forge Premium Whey Protein",
  brand: "Iron Forge",
  price: "3499",
  originalPrice: "4999",
  desc: "25g of pure isolate protein per scoop for maximum recovery. Build muscle faster and recover quicker with our scientifically backed formula.",
  ingredients: "Whey Protein Isolate, Natural and Artificial Flavors, Cocoa Powder, Soy Lecithin, Sucralose.",
  image: '/protein_whey.jpg',
  rating: 4.8,
  reviews: 342,
  flavours: ['Double Rich Chocolate', 'Vanilla Ice Cream', 'Strawberry Banana'],
  sizes: ['2 Lbs', '5 Lbs']
};

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [selectedFlavour, setSelectedFlavour] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        if (res.ok) {
          const data = await res.json();
          const mappedData = {
            ...data,
            id: data._id,
            image: data.images && data.images.length > 0 ? data.images[0] : null,
            reviews: data.numReviews,
            originalPrice: data.price + (data.discount || 0),
          };
          setProduct(mappedData);
          if (mappedData.flavours?.length) setSelectedFlavour(mappedData.flavours[0]);
          if (mappedData.sizes?.length) setSelectedSize(mappedData.sizes[0]);
        } else {
          setProduct({...MOCK_PRODUCT, id});
          setSelectedFlavour(MOCK_PRODUCT.flavours[0]);
          setSelectedSize(MOCK_PRODUCT.sizes[0]);
        }
      } catch (error) {
        setProduct({...MOCK_PRODUCT, id});
        setSelectedFlavour(MOCK_PRODUCT.flavours[0]);
        setSelectedSize(MOCK_PRODUCT.sizes[0]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex justify-center items-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#e5a755]"></div>
      </div>
    );
  }

  if (!product) return <div className="min-h-screen bg-black text-white p-20 text-center">Product not found.</div>;

  const handleAddToCart = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    addToCart(product, { flavour: selectedFlavour, size: selectedSize }, quantity);
  };

  return (
    <div className="py-20 px-6 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* Left Col: Image */}
        <div className="bg-white rounded-2xl overflow-hidden flex items-center justify-center p-8 h-[600px] border border-gray-800">
          <img 
            src={product.image || 'https://via.placeholder.com/600x600?text=Product'} 
            alt={product.name} 
            className="max-w-full max-h-full object-contain"
          />
        </div>

        {/* Right Col: Details */}
        <div className="flex flex-col text-white">
          <h3 className="text-[#e5a755] font-bold uppercase tracking-widest mb-2">{product.brand || 'Iron Forge'}</h3>
          <h1 className="text-4xl md:text-5xl font-black mb-4">{product.name}</h1>
          
          <div className="flex items-center gap-2 mb-6">
            <div className="flex text-[#e5a755]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className={i < Math.floor(product.rating || 5) ? "fill-[#e5a755]" : "text-gray-600"} />
              ))}
            </div>
            <span className="text-gray-400">({product.reviews || 0} Reviews)</span>
          </div>

          <div className="flex items-end gap-4 mb-6">
            <span className="text-4xl font-black">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-xl text-gray-500 line-through mb-1">₹{product.originalPrice}</span>
            )}
          </div>

          <p className="text-gray-300 text-lg mb-8 leading-relaxed">
            {product.desc}
          </p>

          {/* Selectors */}
          <div className="space-y-6 mb-8">
            {/* Flavour */}
            {product.flavours && product.flavours.length > 0 && (
              <div>
                <h4 className="font-bold uppercase mb-3">Select Flavour: <span className="text-[#e5a755]">{selectedFlavour}</span></h4>
                <div className="flex flex-wrap gap-3">
                  {product.flavours.map(flav => (
                    <button 
                      key={flav}
                      onClick={() => setSelectedFlavour(flav)}
                      className={`px-4 py-2 rounded border transition-colors ${selectedFlavour === flav ? 'border-[#e5a755] bg-[#e5a755] text-black font-bold' : 'border-gray-700 bg-[#111111] hover:border-gray-500'}`}
                    >
                      {flav}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size */}
            {product.sizes && product.sizes.length > 0 && (
              <div>
                <h4 className="font-bold uppercase mb-3">Select Size: <span className="text-[#e5a755]">{selectedSize}</span></h4>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map(size => (
                    <button 
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded border transition-colors ${selectedSize === size ? 'border-[#e5a755] bg-[#e5a755] text-black font-bold' : 'border-gray-700 bg-[#111111] hover:border-gray-500'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4 mb-10">
            {/* Quantity */}
            <div className="flex items-center border border-gray-700 rounded bg-[#111111]">
              <button 
                className="px-4 py-3 hover:text-[#e5a755] transition"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >-</button>
              <span className="px-4 py-3 font-bold w-12 text-center">{quantity}</span>
              <button 
                className="px-4 py-3 hover:text-[#e5a755] transition"
                onClick={() => setQuantity(quantity + 1)}
              >+</button>
            </div>

            {/* Add to Cart */}
            <button 
              onClick={handleAddToCart}
              className="flex-grow flex items-center justify-center gap-2 bg-[#e5a755] hover:bg-white text-black px-8 py-4 rounded font-black uppercase tracking-widest transition-colors"
            >
              <ShoppingCart size={20} /> Add to Cart
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-gray-800 pt-8">
            <div className="flex items-center gap-3 text-gray-400">
              <Shield size={24} className="text-[#e5a755]" />
              <span className="text-sm font-bold uppercase">100% Authentic</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400">
              <Truck size={24} className="text-[#e5a755]" />
              <span className="text-sm font-bold uppercase">Free Shipping</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400">
              <RotateCcw size={24} className="text-[#e5a755]" />
              <span className="text-sm font-bold uppercase">30-Day Returns</span>
            </div>
          </div>
          
          {/* Ingredients Section */}
          {product.ingredients && (
             <div className="mt-8 border-t border-gray-800 pt-8">
               <h4 className="font-bold uppercase text-[#e5a755] mb-2">Ingredients</h4>
               <p className="text-gray-400 text-sm leading-relaxed">{product.ingredients}</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
