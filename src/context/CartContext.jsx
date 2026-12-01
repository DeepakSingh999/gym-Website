import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load from local storage
  useEffect(() => {
    const savedCart = localStorage.getItem('ironForgeCart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart');
      }
    }
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('ironForgeCart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, variants = {}, quantity = 1) => {
    setCartItems(prev => {
      // Check if item with same id and all variants already exists
      const existingItemIndex = prev.findIndex(item => {
        if (item.id !== product.id) return false;
        
        // Match variants deeply
        const itemVariants = item.variants || {};
        const incomingVariants = variants || {};
        
        // Assuming variants is an object like { size: 'M', flavour: 'Vanilla', color: {name: 'Red'} }
        const keys1 = Object.keys(itemVariants);
        const keys2 = Object.keys(incomingVariants);
        
        if (keys1.length !== keys2.length) return false;
        
        for (let key of keys1) {
          if (typeof itemVariants[key] === 'object' && typeof incomingVariants[key] === 'object') {
             if (itemVariants[key]?.name !== incomingVariants[key]?.name) return false;
          } else if (itemVariants[key] !== incomingVariants[key]) {
            return false;
          }
        }
        
        return true;
      });

      if (existingItemIndex >= 0) {
        const newItems = [...prev];
        newItems[existingItemIndex].quantity += quantity;
        return newItems;
      }

      return [...prev, { ...product, variants, quantity }];
    });
  };

  const removeFromCart = (index) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
  };

  const updateQuantity = (index, delta) => {
    setCartItems(prev => {
      const newItems = [...prev];
      newItems[index].quantity += delta;
      if (newItems[index].quantity <= 0) {
        return prev.filter((_, i) => i !== index);
      }
      return newItems;
    });
  };
  
  const clearCart = () => {
    setCartItems([]);
  };

  const cartTotal = cartItems.reduce((total, item) => total + (parseFloat(item.price) * item.quantity), 0);
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{ 
      cartItems, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart,
      isCartOpen, 
      setIsCartOpen,
      cartTotal,
      cartCount
    }}>
      {children}
    </CartContext.Provider>
  );
};
