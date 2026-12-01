import { Dumbbell, MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black pt-16 pb-8 px-6 md:px-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-6">
            <Dumbbell size={28} className="text-primary" />
            <span className="text-2xl font-black tracking-wider text-white uppercase">Iron<span className="text-primary">Forge</span></span>
          </Link>
          <p className="text-gray-400 mb-6">
            Push your limits. Break your boundaries. Forge your legacy at IronForge Gym.
          </p>
          <div className="flex gap-4">
            {/* Social links placeholder */}
          </div>
        </div>

        <div>
          <h3 className="text-white font-bold uppercase tracking-wider mb-6">Quick Links</h3>
          <ul className="space-y-3">
            <li><Link to="/" className="text-gray-400 hover:text-primary transition">Home</Link></li>
            <li><Link to="/classes" className="text-gray-400 hover:text-primary transition">Classes</Link></li>
            <li><Link to="/memberships" className="text-gray-400 hover:text-primary transition">Memberships</Link></li>
            <li><a href="#" className="text-gray-400 hover:text-primary transition">Trainers</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold uppercase tracking-wider mb-6">Classes</h3>
          <ul className="space-y-3">
            <li><a href="#" className="text-gray-400 hover:text-primary transition">Strength Training</a></li>
            <li><a href="#" className="text-gray-400 hover:text-primary transition">HIIT Cardio</a></li>
            <li><a href="#" className="text-gray-400 hover:text-primary transition">Yoga & Pilates</a></li>
            <li><a href="#" className="text-gray-400 hover:text-primary transition">Boxing</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold uppercase tracking-wider mb-6">Contact Us</h3>
          <ul className="space-y-4">
            <li className="flex gap-3 text-gray-400">
              <MapPin size={20} className="text-primary shrink-0" />
              <span>hardaspur luckey pg near auto stand</span>
            </li>
            <li className="flex gap-3 text-gray-400">
              <Phone size={20} className="text-primary shrink-0" />
              <span>7889140393</span>
            </li>
            <li className="flex gap-3 text-gray-400">
              <Mail size={20} className="text-primary shrink-0" />
              <span>deepaks86509@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} IronForge Gym. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
