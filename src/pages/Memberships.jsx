import { Check } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Memberships = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const plans = [
    {
      name: "Basic",
      price: "29",
      period: "per month",
      features: [
        "Access to gym equipment",
        "Locker room access",
        "Free Wi-Fi",
        "1 Free orientation session"
      ],
      recommended: false
    },
    {
      name: "Pro",
      price: "59",
      period: "per month",
      features: [
        "Everything in Basic",
        "Unlimited group classes",
        "Access to sauna & pool",
        "1 Personal training session/mo",
        "Guest passes (2/mo)"
      ],
      recommended: true
    },
    {
      name: "Elite",
      price: "99",
      period: "per month",
      features: [
        "Everything in Pro",
        "Unlimited personal training",
        "Nutrition consultation",
        "Exclusive Elite lounge access",
        "Free merchandise pack",
        "Unlimited guest passes"
      ],
      recommended: false
    }
  ];

  return (
    <div className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-black uppercase mb-4">Choose Your <span className="text-primary">Plan</span></h1>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            No initiation fees. No hidden costs. Cancel anytime. Select the membership that fits your goals and lifestyle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`rounded-2xl p-8 border ${plan.recommended ? 'bg-dark-lighter border-primary relative transform md:-translate-y-4 shadow-[0_0_30px_rgba(255,59,59,0.15)]' : 'bg-dark border-gray-800'}`}
            >
              {plan.recommended && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-bold uppercase text-center mb-2">{plan.name}</h3>
              <div className="text-center mb-8">
                <span className="text-5xl font-black">₹{plan.price}</span>
                <span className="text-gray-400 ml-2">{plan.period}</span>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <Check size={20} className="text-primary mr-3 shrink-0 mt-0.5" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
              
              {plan.name === 'Pro' && (
                <button 
                  onClick={() => {
                    if (!user) navigate('/login');
                    else navigate('/pro');
                  }}
                  className="block w-full py-4 rounded-md font-bold uppercase tracking-wider transition text-center bg-[#d4af37] hover:bg-[#b58b2c] text-black"
                >
                  Select Plan
                </button>
              )}
              {plan.name === 'Basic' && (
                <button 
                  onClick={() => {
                    if (!user) navigate('/login');
                    else navigate('/basic');
                  }}
                  className="block w-full py-4 rounded-md font-bold uppercase tracking-wider transition text-center bg-transparent border-2 border-gray-700 hover:border-[#e5a755] hover:text-[#e5a755] text-white"
                >
                  Select Plan
                </button>
              )}
              {plan.name === 'Elite' && (
                <button 
                  onClick={() => {
                    if (!user) navigate('/login');
                    else navigate('/elite');
                  }}
                  className="block w-full py-4 rounded-md font-bold uppercase tracking-wider transition text-center bg-transparent border-2 border-gray-700 hover:border-[#9b5de5] hover:text-[#9b5de5] text-white"
                >
                  Select Plan
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Memberships;
