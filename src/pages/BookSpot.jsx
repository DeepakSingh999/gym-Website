import { Link, useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { 
  User, Clock, Activity, MapPin, 
  Check, Lock, ChevronRight,
  Dumbbell, Heart, Flame, Users, Award
} from 'lucide-react';
import { classDetails } from '../data/classesData';
import { useAuth } from '../context/AuthContext';

const BookSpot = () => {
  const { id } = useParams();
  const classData = classDetails[id] || classDetails[1]; // Fallback to id 1 if not found
  const { user } = useAuth();
  const navigate = useNavigate();
  const [bookingDate, setBookingDate] = useState("");
  const [bookingSlot, setBookingSlot] = useState("");

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white font-sans selection:bg-[#e5a755] selection:text-black pb-20">
      
      {/* Breadcrumb */}
      <div className="pt-28 pb-6 px-6 max-w-7xl mx-auto flex items-center gap-2 text-sm text-gray-500 font-medium">
        <Link to="/" className="hover:text-[#e5a755] transition">Home</Link>
        <ChevronRight size={14} />
        <Link to="/classes" className="hover:text-[#e5a755] transition">Programs</Link>
        <ChevronRight size={14} />
        <span className="text-gray-300">{classData.title}</span>
        <ChevronRight size={14} />
        <span className="text-[#e5a755]">Book Spot</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column - Details */}
        <div className="lg:col-span-7">
          <div className="flex flex-col md:flex-row gap-8 mb-12">
            
            {/* Image with overlay card */}
            <div className="relative w-full md:w-1/2 flex-shrink-0 mb-16 md:mb-0">
              <div className="h-[450px] rounded-xl overflow-hidden">
                <img 
                  src={classData.image} 
                  alt={classData.title} 
                  className="w-full h-full object-cover grayscale opacity-80"
                />
              </div>
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 md:left-4 md:translate-x-0 bg-[#111] p-5 rounded-xl border border-white/10 w-[90%] md:w-[110%] shadow-2xl backdrop-blur-md">
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-4">
                    <User size={16} className="text-[#e5a755]" />
                    <span className="text-gray-400 w-20">Trainer</span>
                    <span className="font-semibold">{classData.trainer}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Clock size={16} className="text-[#e5a755]" />
                    <span className="text-gray-400 w-20">Time</span>
                    <span className="font-semibold">{classData.time}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Activity size={16} className="text-[#e5a755]" />
                    <span className="text-gray-400 w-20">Intensity</span>
                    <span className="font-semibold">{classData.intensity}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Clock size={16} className="text-[#e5a755]" />
                    <span className="text-gray-400 w-20">Duration</span>
                    <span className="font-semibold">{classData.duration}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <MapPin size={16} className="text-[#e5a755]" />
                    <span className="text-gray-400 w-20">Location</span>
                    <span className="font-semibold truncate">{classData.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Title & Description */}
            <div className="mt-12 md:mt-0 pt-4 md:pt-0">
              <h4 className="text-[#e5a755] font-bold tracking-widest text-sm mb-2 uppercase">{classData.subtitle}</h4>
              <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-6">
                {classData.title.split(' ')[0]}<br />{classData.title.split(' ').slice(1).join(' ')}
              </h1>
              <p className="text-gray-400 leading-relaxed mb-8">
                {classData.desc}
              </p>

              <h3 className="text-xl font-bold uppercase tracking-wide mb-4">WHAT TO EXPECT?</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-300">
                  <Check size={18} className="text-[#e5a755] flex-shrink-0" /> Full body conditioning
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <Check size={18} className="text-[#e5a755] flex-shrink-0" /> Improved strength & endurance
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <Check size={18} className="text-[#e5a755] flex-shrink-0" /> High calorie burn
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <Check size={18} className="text-[#e5a755] flex-shrink-0" /> Functional movements
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <Check size={18} className="text-[#e5a755] flex-shrink-0" /> Expert coaching & motivation
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Column - Booking Form */}
        <div className="lg:col-span-5 relative z-20">
          <div className="bg-[#111] border border-white/10 rounded-2xl p-8 shadow-2xl mt-12 lg:mt-0">
            <h2 className="text-2xl font-black uppercase tracking-wider mb-2">BOOK YOUR SPOT</h2>
            <p className="text-gray-400 text-sm mb-8">Fill in the details below to reserve your spot.</p>

            <form 
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                if (!user) {
                  navigate('/login');
                } else {
                  localStorage.setItem('selectedPlan', 'class_booking'); 
                  localStorage.setItem('checkoutAmount', classData.price); 
                  localStorage.setItem('checkoutTitle', classData.title + " Booking");
                  navigate('/payment');
                }
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input 
                  type="text" 
                  required
                  placeholder="Full Name" 
                  className="w-full bg-[#1a1a1a] border border-gray-800 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#e5a755] transition text-white placeholder-gray-500"
                />
                <input 
                  type="tel" 
                  required
                  placeholder="Phone Number" 
                  className="w-full bg-[#1a1a1a] border border-gray-800 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#e5a755] transition text-white placeholder-gray-500"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input 
                  type="email" 
                  required
                  placeholder="Email Address" 
                  className="w-full bg-[#1a1a1a] border border-gray-800 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#e5a755] transition text-white placeholder-gray-500"
                />
                <input 
                  type="number" 
                  required
                  placeholder="Age" 
                  className="w-full bg-[#1a1a1a] border border-gray-800 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#e5a755] transition text-white placeholder-gray-500"
                />
              </div>

              <input 
                type="date" 
                required
                value={bookingDate} 
                onChange={(e) => setBookingDate(e.target.value)} 
                className="w-full bg-[#1a1a1a] border border-gray-800 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#e5a755] transition text-gray-400"
              />

              <select 
                value={bookingSlot} 
                required
                onChange={(e) => setBookingSlot(e.target.value)} 
                className="w-full bg-[#1a1a1a] border border-gray-800 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#e5a755] transition text-gray-400 appearance-none"
              >
                <option value="" disabled>Select Slot</option>
                <option value="6am">6:00 AM - 7:00 AM</option>
                <option value="7am">7:00 AM - 8:00 AM</option>
                <option value="6pm">6:00 PM - 7:00 PM</option>
              </select>

              <textarea 
                placeholder="Any Notes (Optional)" 
                rows="3"
                className="w-full bg-[#1a1a1a] border border-gray-800 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#e5a755] transition text-white placeholder-gray-500 resize-none"
              ></textarea>

              <div className="bg-[#1a1a1a] border border-gray-800 rounded-md p-4 flex items-center justify-between">
                <span className="text-gray-400 text-sm font-bold tracking-wider">SESSION PRICE</span>
                <div className="flex items-end gap-2">
                  <span className="text-[#e5a755] text-3xl font-black leading-none">₹{classData.price}</span>
                  <span className="text-gray-500 text-sm mb-1">/ per session</span>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#e5a755] hover:bg-[#c98a3c] text-black font-black uppercase tracking-widest py-4 rounded-md transition duration-300 mt-2 shadow-[0_0_15px_rgba(229,167,85,0.3)]"
              >
                CONFIRM BOOKING
              </button>
              
              <div className="flex items-center justify-center gap-2 text-gray-500 text-xs mt-4">
                <Lock size={12} /> Your booking is secure and confidential.
              </div>
            </form>
          </div>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-16 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Meet Trainer */}
        <div className="lg:col-span-4 border-r-0 lg:border-r border-white/10 pr-0 lg:pr-8">
          <h3 className="text-lg font-bold uppercase tracking-wider mb-8">MEET YOUR TRAINER</h3>
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#e5a755] flex-shrink-0 bg-white">
              <img src={classData.trainerImg} alt={classData.trainer} className="w-full h-full object-cover" />
            </div>
            <div>
              <h4 className="text-xl font-black uppercase mb-1">{classData.trainer}</h4>
              <p className="text-[#e5a755] text-sm font-bold mb-3">{classData.trainerRole}</p>
              <p className="text-gray-400 text-xs leading-relaxed mb-4">
                {classData.trainerDesc}
              </p>
              <button className="border border-[#e5a755] text-[#e5a755] hover:bg-[#e5a755] hover:text-black transition px-6 py-2 rounded-sm text-xs font-bold uppercase tracking-widest">
                VIEW PROFILE
              </button>
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div className="lg:col-span-8">
          <h3 className="text-lg font-bold uppercase tracking-wider mb-8">PROGRAM HIGHLIGHTS</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            <div className="text-center">
              <Dumbbell className="w-10 h-10 mx-auto text-[#e5a755] mb-3" strokeWidth={1.5} />
              <h5 className="font-bold uppercase text-sm mb-2">STRENGTH</h5>
              <p className="text-gray-400 text-xs leading-relaxed">Build lean muscle & get stronger.</p>
            </div>
            <div className="text-center">
              <Heart className="w-10 h-10 mx-auto text-[#e5a755] mb-3" strokeWidth={1.5} />
              <h5 className="font-bold uppercase text-sm mb-2">ENDURANCE</h5>
              <p className="text-gray-400 text-xs leading-relaxed">Improve stamina & performance.</p>
            </div>
            <div className="text-center">
              <Flame className="w-10 h-10 mx-auto text-[#e5a755] mb-3" strokeWidth={1.5} />
              <h5 className="font-bold uppercase text-sm mb-2">CALORIE BURN</h5>
              <p className="text-gray-400 text-xs leading-relaxed">Burn fat & boost your metabolism.</p>
            </div>
            <div className="text-center">
              <Users className="w-10 h-10 mx-auto text-[#e5a755] mb-3" strokeWidth={1.5} />
              <h5 className="font-bold uppercase text-sm mb-2">COMMUNITY</h5>
              <p className="text-gray-400 text-xs leading-relaxed">Train with a supportive fitness community.</p>
            </div>
            <div className="text-center">
              <Award className="w-10 h-10 mx-auto text-[#e5a755] mb-3" strokeWidth={1.5} />
              <h5 className="font-bold uppercase text-sm mb-2">RESULTS</h5>
              <p className="text-gray-400 text-xs leading-relaxed">Track progress & achieve your goals.</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default BookSpot;
