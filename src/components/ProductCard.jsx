import React from 'react';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product, onAddToCart, onWishlist }) => {
  const navigate = useNavigate();
  const {
    id,
    name,
    brand,
    rating,
    reviews,
    originalPrice,
    price,
    memberPrice,
    image,
    badges,
  } = product;

  return (
    <div className="bg-[#111111] border border-gray-800 rounded-xl overflow-hidden group hover:border-[#e5a755] transition-all duration-300 flex flex-col h-full relative">
      {/* Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {badges?.includes('Best Seller') && (
          <span className="bg-[#e5a755] text-black text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">
            Best Seller
          </span>
        )}
        {badges?.includes('New') && (
          <span className="bg-white text-black text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">
            New
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button 
        onClick={(e) => { e.stopPropagation(); onWishlist?.(product); }}
        className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-[#e5a755] rounded-full text-gray-300 hover:text-black transition-colors backdrop-blur-sm"
      >
        <Heart size={20} />
      </button>

      {/* Image Area */}
      <div 
        className="h-64 bg-white relative overflow-hidden flex items-center justify-center p-4 cursor-pointer"
        onClick={() => navigate(`/product/${id}`)}
      >
        <img 
          src={image || 'https://via.placeholder.com/300x300?text=Product'} 
          alt={name} 
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Content Area */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">
          {brand || 'Iron Forge'}
        </div>
        
        <h3 
          className="text-lg font-bold text-white mb-2 line-clamp-2 hover:text-[#e5a755] transition-colors cursor-pointer"
          onClick={() => navigate(`/product/${id}`)}
        >
          {name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              size={14} 
              className={i < Math.floor(rating || 5) ? "text-[#e5a755] fill-[#e5a755]" : "text-gray-600"} 
            />
          ))}
          <span className="text-gray-400 text-xs ml-1">({reviews || 0})</span>
        </div>

        {/* Pricing */}
        <div className="mt-auto">
          <div className="flex items-end gap-2 mb-1">
            <span className="text-2xl font-black text-white">₹{price}</span>
            {originalPrice && (
              <span className="text-gray-500 line-through text-sm mb-1">₹{originalPrice}</span>
            )}
          </div>
          
          {memberPrice && (
            <div className="bg-[#1a1a1a] border border-[#e5a755]/30 rounded px-2 py-1 mb-4 flex items-center gap-2">
              <span className="text-[#e5a755] font-bold text-xs uppercase">Member Price</span>
              <span className="text-[#e5a755] font-bold">₹{memberPrice}</span>
            </div>
          )}

          {/* Add to Cart */}
          <button 
            onClick={(e) => { e.stopPropagation(); onAddToCart?.(product); }}
            className="w-full flex items-center justify-center gap-2 bg-white text-black hover:bg-[#e5a755] hover:text-white px-4 py-3 rounded-lg font-bold uppercase tracking-wider transition-colors duration-300 mt-4"
          >
            <ShoppingCart size={18} /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
