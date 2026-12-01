import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ChevronRight, Check, User, Mail, Phone, 
  Calendar, Users, MapPin, AlertCircle,
  Shield, CreditCard, XOctagon, HeadphonesIcon,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const planDetails = {
  basic: {
    id: 'basic',
    name: 'BASIC',
    subtitle: 'Start Your Fitness Journey',
    price: 1499,
    features: [
      'Gym Access (Limited Hours)',
      'Basic Workout Plan',
      'Locker Facility',
      '1 Group Class / Week'
    ]
  },
  pro: {
    id: 'pro',
    name: 'PRO',
    subtitle: 'Take Your Fitness to Next Level',
    price: 2999,
    features: [
      'All Basic Features',
      'Personal Trainer (2 Sessions/Month)',
      'Diet Plan',
      'Unlimited Gym Access',
      '2 Guest Passes / Month',
      'Group Classes (Unlimited)'
    ]
  },
  elite: {
    id: 'elite',
    name: 'ELITE',
    subtitle: 'Ultimate Fitness Experience',
    price: 4999,
    features: [
      'All Pro Features',
      'Personal Trainer (Unlimited)',
      'Advanced Diet Plan',
      'Body Composition Analysis',
      'Steam & Sauna Access',
      'Priority Support'
    ]
  }
};

const JoinPlan = () => {
  const { planId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // Default to basic if invalid planId
  const initialPlan = planDetails[planId] ? planId : 'basic';
  const [selectedPlan, setSelectedPlan] = useState(initialPlan);
  const [duration, setDuration] = useState(1);

  // Update selected plan if URL changes
  useEffect(() => {
    if (planDetails[planId]) {
      setSelectedPlan(planId);
    }
  }, [planId]);

  const currentPlan = planDetails[selectedPlan];
  const totalAmount = currentPlan.price * duration;

  const handlePlanSelect = (id) => {
    setSelectedPlan(id);
    navigate(`/join/${id}`);
  };

  return (
    <div className="bg-dark min-h-screen text-white font-sans pb-20">
      
      {/* Breadcrumb */}
      <div className="pt-28 pb-8 px-6 max-w-7xl mx-auto flex items-center gap-2 text-sm text-gray-500 font-medium">
        <Link to="/" className="hover:text-primary transition">Home</Link>
        <ChevronRight size={14} />
        <Link to="/memberships" className="hover:text-primary transition">Membership</Link>
        <ChevronRight size={14} />
        <span className="text-gray-300">Choose Plan</span>
        <ChevronRight size={14} />
        <span className="text-primary uppercase">Join {currentPlan.name}</span>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Top Section: Title & Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          <div className="lg:col-span-4 pr-4">
            <h4 className="text-primary font-bold tracking-widest text-sm mb-4 uppercase">STEP 1 OF 3</h4>
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-6">
              JOIN {currentPlan.name}<br />MEMBERSHIP
            </h1>
            <p className="text-gray-400 leading-relaxed text-sm">
              Fill in your details and complete your registration. Start your fitness journey with Iron Forge Fitness.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.values(planDetails).map((plan) => {
              const isSelected = selectedPlan === plan.id;
              return (
                <div 
                  key={plan.id}
                  onClick={() => handlePlanSelect(plan.id)}
                  className={`relative rounded-xl p-6 border-2 cursor-pointer transition-all duration-300 flex flex-col ${
                    isSelected 
                      ? 'border-primary bg-primary/5 shadow-[0_0_20px_rgba(255,59,59,0.15)] transform md:-translate-y-2' 
                      : 'border-gray-800 bg-dark-lighter hover:border-gray-600'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute -top-3 left-6 bg-primary text-white text-[10px] font-black px-3 py-1 rounded-sm tracking-wider uppercase">
                      SELECTED
                    </div>
                  )}
                  
                  <h3 className={`text-xl font-black uppercase tracking-wider mb-1 ${isSelected ? 'text-primary' : 'text-white'}`}>
                    {plan.name}
                  </h3>
                  <p className="text-gray-400 text-xs mb-4">{plan.subtitle}</p>
                  
                  <div className="flex items-end gap-1 mb-6">
                    <span className="text-3xl font-black">₹{plan.price}</span>
                    <span className="text-gray-500 text-xs mb-1">/ Month</span>
                  </div>
                  
                  <ul className="space-y-3 mb-8 flex-grow">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-xs text-gray-300">
                        <Check size={14} className={`${isSelected ? 'text-primary' : 'text-gray-500'} mr-2 shrink-0 mt-0.5`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button 
                    className={`w-full py-3 rounded-md text-xs font-bold uppercase tracking-widest transition ${
                      isSelected 
                        ? 'bg-primary text-white' 
                        : 'bg-transparent border border-gray-700 text-gray-400 hover:text-white'
                    }`}
                  >
                    {isSelected ? (
                      <span className="flex items-center justify-center gap-2"><Check size={14}/> SELECTED</span>
                    ) : (
                      'SELECT PLAN'
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Middle Section: Form & Order Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
          
          {/* Form */}
          <div className="lg:col-span-8 bg-dark-lighter border border-gray-800 rounded-xl p-8">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-[1px] flex-grow bg-gray-800"></div>
              <h2 className="text-sm font-bold uppercase tracking-widest text-white">YOUR DETAILS</h2>
              <div className="h-[1px] flex-grow bg-gray-800"></div>
            </div>            <form 
              id="join-form" 
              onSubmit={(e) => { 
                e.preventDefault(); 
                if (user) { 
                  localStorage.setItem('selectedPlan', currentPlan.id); 
                  localStorage.setItem('checkoutAmount', totalAmount); 
                  localStorage.setItem('checkoutTitle', currentPlan.name); 
                  navigate('/payment'); 
                } else { 
                  navigate('/create-account'); 
                } 
              }} 
              className="space-y-5"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <input required type="text" placeholder="Full Name" className="w-full bg-[#111] border border-gray-800 rounded-md py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary transition text-white" />
                </div>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <input required type="email" placeholder="Email Address" className="w-full bg-[#111] border border-gray-800 rounded-md py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary transition text-white" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <input required type="tel" placeholder="Phone Number" className="w-full bg-[#111] border border-gray-800 rounded-md py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary transition text-white" />
                </div>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <input required type="text" placeholder="Date of Birth" className="w-full bg-[#111] border border-gray-800 rounded-md py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary transition text-white" onFocus={(e) => e.target.type = 'date'} onBlur={(e) => { if(!e.target.value) e.target.type = 'text'; }} />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <select required className="w-full bg-[#111] border border-gray-800 rounded-md py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary transition text-white appearance-none">
                    <option value="" disabled selected>Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <input required type="text" placeholder="Address" className="w-full bg-[#111] border border-gray-800 rounded-md py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary transition text-white" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="relative">
                  <AlertCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <input required type="text" placeholder="Emergency Contact Name" className="w-full bg-[#111] border border-gray-800 rounded-md py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary transition text-white" />
                </div>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <input required type="tel" placeholder="Emergency Contact Number" className="w-full bg-[#111] border border-gray-800 rounded-md py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-primary transition text-white" />
                </div>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4 bg-dark-lighter border border-gray-800 rounded-xl p-8 flex flex-col h-full">
            <h2 className="text-sm font-bold uppercase tracking-widest text-white mb-6 border-b border-gray-800 pb-4">ORDER SUMMARY</h2>
            
            <div className="space-y-6 flex-grow">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">Plan</span>
                <span className="font-bold text-white">{currentPlan.name} Membership</span>
              </div>
              
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">Duration</span>
                <select 
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="bg-[#111] border border-gray-800 text-white text-xs rounded px-3 py-1.5 focus:outline-none focus:border-primary"
                >
                  <option value={1}>1 Month</option>
                  <option value={3}>3 Months</option>
                  <option value={6}>6 Months</option>
                  <option value={12}>12 Months</option>
                </select>
              </div>

              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">Price</span>
                <span className="font-bold text-primary">₹{currentPlan.price}</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-800">
              <div className="flex justify-between items-center mb-6">
                <span className="text-gray-300 font-bold">Total Amount</span>
                <span className="text-3xl font-black text-primary">₹{totalAmount}</span>
              </div>
              
              <div className="flex items-center justify-center gap-2 text-gray-500 text-[11px]">
                <Shield size={12} /> Secure payment. Your details are safe with us.
              </div>
            </div>
          </div>
          
        </div>

        {/* Bottom Section: Badges & Button */}
        <div className="bg-dark-lighter border border-gray-800 rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 w-full md:w-2/3">
            <div className="flex items-start gap-3">
              <CreditCard className="text-primary w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-bold text-white mb-0.5">No Hidden Charges</h5>
                <p className="text-[10px] text-gray-500">100% transparent pricing</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Shield className="text-primary w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-bold text-white mb-0.5">Secure Payment</h5>
                <p className="text-[10px] text-gray-500">Encrypted transactions</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <XOctagon className="text-primary w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-bold text-white mb-0.5">Cancel Anytime</h5>
                <p className="text-[10px] text-gray-500">Hassle-free cancellation</p>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/3 flex flex-col items-center md:items-end text-center md:text-right">
            <button 
              type="submit" 
              form="join-form"
              className="w-full bg-primary hover:bg-primary-dark text-white font-black uppercase tracking-widest py-4 rounded-md transition duration-300 flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(255,59,59,0.3)] mb-2"
            >
              PROCEED TO SECURE CHECKOUT <ArrowRight size={18} />
            </button>
            <p className="text-[10px] text-gray-500">
              {user ? 'You will be redirected to complete your payment.' : 'You will be redirected to create your account before payment.'}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default JoinPlan;
