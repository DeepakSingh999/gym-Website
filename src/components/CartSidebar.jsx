import { X, Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const CartSidebar = () => {
  const navigate = useNavigate();
  const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/70 z-40 backdrop-blur-sm"
        onClick={() => setIsCartOpen(false)}
      ></div>
      
      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-dark border-l border-gray-800 z-50 flex flex-col shadow-2xl transition-transform duration-300 transform translate-x-0">
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <h2 className="text-2xl font-black uppercase text-white">Your Cart</h2>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="text-gray-400 hover:text-white transition"
          >
            <X size={28} />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {cartItems.length === 0 ? (
            <div className="text-center text-gray-500 py-10">
              Your cart is empty. Let's get some gains!
            </div>
          ) : (
            cartItems.map((item, index) => (
              <div key={index} className="flex gap-4 border-b border-gray-800 pb-6">
                <div className="w-24 h-24 bg-white rounded-md overflow-hidden flex-shrink-0">
                  <img 
                    src={item.variants?.color?.image || item.image} 
                    alt={item.name} 
                    className="w-full h-full object-contain"
                    style={item.variants?.color?.cssFilter ? { filter: item.variants.color.cssFilter } : {}}
                  />
                </div>
                <div className="flex flex-col flex-grow">
                  <h3 className="font-bold text-white leading-tight mb-1">{item.name}</h3>
                  
                  {item.variants && Object.entries(item.variants).map(([key, val]) => (
                    val && <p key={key} className="text-sm text-gray-400 mb-1 capitalize">{key}: {typeof val === 'object' ? val.name : val}</p>
                  ))}
                  
                  {item.selectedColor && !item.variants && (
                    <p className="text-sm text-gray-400 mb-2">Color: {item.selectedColor.name}</p>
                  )}
                  
                  <div className="mt-auto flex items-center justify-between">
                    <span className="font-bold text-primary">₹{item.price}</span>
                    
                    <div className="flex items-center gap-3 bg-dark-lighter rounded-md px-2 py-1">
                      <button onClick={() => updateQuantity(index, -1)} className="text-gray-400 hover:text-white">
                        <Minus size={16} />
                      </button>
                      <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(index, 1)} className="text-gray-400 hover:text-white">
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => removeFromCart(index)}
                  className="text-gray-500 hover:text-red-500 transition self-start p-1"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-6 border-t border-gray-800 bg-dark-lighter">
            <div className="flex justify-between items-center mb-6">
              <span className="text-gray-400 uppercase font-bold tracking-wider">Subtotal</span>
              <span className="text-3xl font-black text-white">₹{cartTotal.toFixed(2)}</span>
            </div>
            <button 
              onClick={() => { 
                setIsCartOpen(false); 
                navigate("/checkout"); 
              }} 
              className="w-full bg-primary hover:bg-primary-dark text-white py-4 rounded-md font-bold uppercase tracking-wider transition text-lg"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;
