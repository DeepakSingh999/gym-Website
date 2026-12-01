import { Link } from 'react-router-dom';
import { 
  Dumbbell, Clock, Clipboard, Lock, 
  Users, Activity, Wifi, Headset,
  IndianRupee, ShieldCheck, PauseCircle, UserPlus,
  ArrowRight
} from 'lucide-react';

const BasicMembership = () => {
  const accent = "#e5a755";
  
  const features = [
    {
      icon: <Dumbbell className="w-8 h-8 mx-auto mb-4" style={{ color: accent }} />,
      title: "GYM ACCESS",
      desc: "Access to all gym equipment during working hours."
    },
    {
      icon: <Clock className="w-8 h-8 mx-auto mb-4" style={{ color: accent }} />,
      title: "FLEXIBLE TIMINGS",
      desc: "Workout at your convenience within gym hours."
    },
    {
      icon: <Clipboard className="w-8 h-8 mx-auto mb-4" style={{ color: accent }} />,
      title: "BASIC WORKOUT PLAN",
      desc: "General workout plan to help you get started."
    },
    {
      icon: <Lock className="w-8 h-8 mx-auto mb-4" style={{ color: accent }} />,
      title: "LOCKER FACILITY",
      desc: "Secure your belongings with our locker facility."
    },
    {
      icon: <Users className="w-8 h-8 mx-auto mb-4" style={{ color: accent }} />,
      title: "GROUP CLASSES",
      desc: "Access to selected group classes like Zumba & Yoga."
    },
    {
      icon: <Activity className="w-8 h-8 mx-auto mb-4" style={{ color: accent }} />,
      title: "FITNESS ASSESSMENT",
      desc: "One-time basic fitness assessment included."
    },
    {
      icon: <Wifi className="w-8 h-8 mx-auto mb-4" style={{ color: accent }} />,
      title: "FREE WIFI",
      desc: "Stay connected with high-speed Wi-Fi."
    },
    {
      icon: <Headset className="w-8 h-8 mx-auto mb-4" style={{ color: accent }} />,
      title: "MEMBER SUPPORT",
      desc: "Assistance from our team whenever you need."
    }
  ];

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white font-sans selection:bg-[#e5a755] selection:text-black">
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2000&auto=format&fit=crop" 
            alt="Gym Background" 
            className="w-full h-full object-cover opacity-20 object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/95 to-[#0a0a0a]/70"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2">
            <div className="inline-block border-2 border-[#e5a755] px-4 py-1 mb-4 rounded-sm">
              <h1 className="text-3xl font-bold tracking-widest text-[#e5a755] uppercase">
                BASIC
              </h1>
            </div>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-wider mb-8">
              MEMBERSHIP
            </h2>
            
            <div className="flex items-center gap-4 mb-6">
              <svg className="w-5 h-5 text-[#e5a755] fill-current" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            </div>

            <h3 className="text-xl md:text-2xl font-bold mb-2 text-[#e5a755] tracking-wide">
              START YOUR FITNESS JOURNEY
            </h3>
            <p className="text-gray-300 text-lg mb-10 leading-relaxed">
              Everything you need to build a healthy routine.
            </p>

            <div className="inline-block border border-white/20 p-1 bg-black/60 backdrop-blur-md rounded-md w-full max-w-sm">
              <div className="px-8 py-5 border-b border-white/10 flex items-end gap-2">
                <span className="text-5xl font-black">₹1,499</span>
                <span className="text-[#e5a755] font-bold text-lg mb-1 tracking-widest">/ MONTH</span>
              </div>
              <Link to="/join/basic" className="w-full bg-[#e5a755] hover:bg-[#c98a3c] text-black font-black uppercase tracking-widest py-4 flex items-center justify-center gap-3 transition duration-300">
                JOIN BASIC NOW <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="h-[1px] w-16 md:w-32 bg-white/20"></div>
            <h2 className="text-2xl font-bold uppercase tracking-widest">WHAT'S INCLUDED?</h2>
            <div className="h-[1px] w-16 md:w-32 bg-white/20"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature, index) => (
              <div key={index} className="border border-[#e5a755]/40 p-8 text-center rounded-sm bg-[#e5a755]/[0.02] hover:bg-[#e5a755]/10 transition duration-300">
                {feature.icon}
                <h4 className="text-base font-bold uppercase tracking-wider mb-2 text-[#e5a755]">{feature.title}</h4>
                <p className="text-gray-300 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Bar */}
      <section className="border-t border-[#e5a755]/30 bg-[#111] py-8 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex items-center gap-4">
            <IndianRupee className="w-8 h-8 text-[#e5a755] flex-shrink-0" />
            <div>
              <h4 className="font-bold text-white text-sm tracking-widest">AFFORDABLE PLAN</h4>
              <p className="text-gray-400 text-xs mt-1">Best option for getting started.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <ShieldCheck className="w-8 h-8 text-[#e5a755] flex-shrink-0" />
            <div>
              <h4 className="font-bold text-white text-sm tracking-widest">NO CONTRACT</h4>
              <p className="text-gray-400 text-xs mt-1">Join with flexibility.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <PauseCircle className="w-8 h-8 text-[#e5a755] flex-shrink-0" />
            <div>
              <h4 className="font-bold text-white text-sm tracking-widest">FREEZE OPTION</h4>
              <p className="text-gray-400 text-xs mt-1">Freeze membership for up to 7 days.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <UserPlus className="w-8 h-8 text-[#e5a755] flex-shrink-0" />
            <div>
              <h4 className="font-bold text-white text-sm tracking-widest">REFER & EARN</h4>
              <p className="text-gray-400 text-xs mt-1">Refer your friends and earn benefits.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default BasicMembership;
