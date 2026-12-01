import { useState, useEffect } from 'react';
import { Menu, X, Dumbbell, ShoppingCart, User, LogOut, ChevronDown } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { cartCount, setIsCartOpen } = useCart();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Classes', path: '/classes' },
    { name: 'Trainers', path: '/trainers' },
    { name: 'Memberships', path: '/memberships' },
    { name: 'Shop', path: '/shop' }
  ];

  const handleLogout = () => {
    logout();
    setIsProfileOpen(false);
    navigate('/');
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-dark/95 backdrop-blur-sm py-4 shadow-lg border-b border-gray-800' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center">
          
          <Link to="/" className="flex items-center gap-2 group">
            <Dumbbell className="text-primary w-8 h-8 transform group-hover:-rotate-12 transition duration-300" />
            <span className="text-2xl font-black tracking-tighter uppercase">Iron<span className="text-primary">Forge</span></span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className={`text-sm font-bold uppercase tracking-wider transition ${location.pathname === link.path ? 'text-primary' : 'text-gray-300 hover:text-white'}`}
              >
                {link.name}
              </Link>
            ))}
            
            <div className="flex items-center space-x-6 ml-4">
              {user ? (
                <div className="relative group">
                  <button 
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-300 hover:text-primary transition"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary flex items-center justify-center text-primary overflow-hidden">
                      {user.photo ? (
                        <img src={user.photo} alt={user.name} className="w-full h-full object-cover" />
                      ) : (
                        user.name.charAt(0)
                      )}
                    </div>
                    <span>{user.email.split('@')[0]}</span>
                    <ChevronDown size={14} className={`transition transform ${isProfileOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isProfileOpen && (
                    <div className="absolute top-full right-0 mt-4 w-48 bg-dark-lighter border border-gray-800 rounded-lg shadow-xl overflow-hidden py-2 flex flex-col">
                      <Link 
                        to="/profile" 
                        onClick={() => setIsProfileOpen(false)}
                        className="px-4 py-3 text-sm font-bold uppercase tracking-wider text-gray-300 hover:bg-[#111] hover:text-primary transition flex items-center gap-2"
                      >
                        <User size={16} /> View Profile
                      </Link>
                      <button 
                        onClick={handleLogout}
                        className="px-4 py-3 text-sm font-bold uppercase tracking-wider text-red-500 hover:bg-red-500/10 transition flex items-center gap-2 text-left"
                      >
                        <LogOut size={16} /> Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link 
                  to="/create-account" 
                  className="hidden md:flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-300 hover:text-primary transition"
                >
                  <User size={18} />
                  <span>Join / Login</span>
                </Link>
              )}
              
              <button 
                onClick={() => setIsCartOpen(true)}
                className="text-white hover:text-primary transition relative group flex items-center gap-2"
              >
                <ShoppingCart size={24} />
                <span className="hidden md:inline text-sm font-bold uppercase tracking-wider group-hover:text-primary transition">Cart</span>
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 -mt-1 -mr-1 flex justify-center items-center bg-primary text-white text-[10px] font-bold h-5 w-5 rounded-full border-2 border-dark">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
          
          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="text-white relative"
            >
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex justify-center items-center bg-primary text-white text-[10px] font-bold h-4 w-4 rounded-full border-2 border-dark">
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-white focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-dark-lighter border-t border-gray-800 shadow-xl py-4 flex flex-col space-y-4 px-6">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`text-lg font-bold uppercase tracking-wider ${location.pathname === link.path ? 'text-primary' : 'text-gray-300'}`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-gray-800 flex flex-col gap-4">
              {user ? (
                <>
                  <Link 
                    to="/profile"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 text-lg font-bold uppercase tracking-wider text-gray-300"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary flex items-center justify-center text-primary overflow-hidden">
                      {user.photo ? (
                        <img src={user.photo} alt={user.name} className="w-full h-full object-cover" />
                      ) : (
                        user.name.charAt(0)
                      )}
                    </div>
                    <span>View Profile</span>
                  </Link>
                  <button 
                    onClick={() => { handleLogout(); setIsOpen(false); }}
                    className="flex items-center gap-2 text-lg font-bold uppercase tracking-wider text-red-500"
                  >
                    <LogOut size={20} />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <Link 
                  to="/create-account"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 text-lg font-bold uppercase tracking-wider text-gray-300"
                >
                  <User size={20} />
                  <span>Join / Login</span>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
