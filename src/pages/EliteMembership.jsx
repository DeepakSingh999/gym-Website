import { Link } from 'react-router-dom';
import { 
  Dumbbell, ClipboardList, LineChart, Ticket, 
  Users, Thermometer, Percent, ShieldCheck,
  CalendarDays, PauseCircle, Star, Target,
  ArrowRight
} from 'lucide-react';

const EliteMembership = () => {
  const accent = "#9b5de5";
  
  const features = [
    {
      icon: <Dumbbell className="w-8 h-8 mx-auto mb-4" style={{ color: accent }} />,
      title: "PERSONAL TRAINER",
      desc: "Get guidance from certified personal trainers."
    },
    {
      icon: <ClipboardList className="w-8 h-8 mx-auto mb-4" style={{ color: accent }} />,
      title: "PERSONALIZED PLAN",
      desc: "Customized workout plan based on your goals."
    },
    {
      icon: <ClipboardList className="w-8 h-8 mx-auto mb-4" style={{ color: accent }} />,
      title: "DIET PLAN",
      desc: "Personalized diet plan to support your fitness goals."
    },
    {
      icon: <LineChart className="w-8 h-8 mx-auto mb-4" style={{ color: accent }} />,
      title: "MONTHLY TRACKING",
      desc: "Track your progress with monthly body analysis."
    },
    {
      icon: <Users className="w-8 h-8 mx-auto mb-4" style={{ color: accent }} />,
      title: "ADVANCED CLASSES",
      desc: "Access to premium classes like HIIT, CrossFit & more."
    },
    {
      icon: <Ticket className="w-8 h-8 mx-auto mb-4" style={{ color: accent }} />,
      title: "1 GUEST PASS / MONTH",
      desc: "Bring a friend along and enjoy your workout."
    },
    {
      icon: <Thermometer className="w-8 h-8 mx-auto mb-4" style={{ color: accent }} />,
      title: "STEAM & SAUNA",
      desc: "Relax and recover with our steam and sauna."
    },
    {
      icon: <Percent className="w-8 h-8 mx-auto mb-4" style={{ color: accent }} />,
      title: "DISCOUNTS",
      desc: "Exclusive discounts on supplements & merchandise."
    }
  ];

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white font-sans selection:bg-[#9b5de5] selection:text-white">
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2000&auto=format&fit=crop" 
            alt="Gym Background" 
            className="w-full h-full object-cover opacity-20 object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#0a0a0a] via-[#0a0a0a]/95 to-[#0a0a0a]/70"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row-reverse items-center gap-12">
          <div className="w-full md:w-1/2">
            <div className="inline-block border-2 border-[#9b5de5] px-4 py-1 mb-4 rounded-sm">
              <h1 className="text-3xl font-bold tracking-widest text-[#9b5de5] uppercase">
                ELITE
              </h1>
            </div>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-wider mb-8">
              MEMBERSHIP
            </h2>
            
            <div className="flex items-center gap-4 mb-6">
              <svg className="w-5 h-5 text-[#9b5de5] fill-current" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            </div>

            <h3 className="text-xl md:text-2xl font-bold mb-2 text-[#9b5de5] tracking-wide">
              EXPERIENCE PREMIUM FITNESS
            </h3>
            <p className="text-gray-300 text-lg mb-10 leading-relaxed max-w-sm">
              Advanced support, personal guidance and premium facilities.
            </p>

            <div className="inline-block border border-white/20 p-1 bg-black/60 backdrop-blur-md rounded-md w-full max-w-sm">
              <div className="px-8 py-5 border-b border-white/10 flex items-end gap-2">
                <span className="text-5xl font-black">₹2,299</span>
                <span className="text-[#9b5de5] font-bold text-lg mb-1 tracking-widest">/ MONTH</span>
              </div>
              <Link to="/join/elite" className="w-full bg-[#9b5de5] hover:bg-[#7b46b8] text-white font-black uppercase tracking-widest py-4 flex items-center justify-center gap-3 transition duration-300">
                JOIN ELITE NOW <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="h-[1px] w-16 md:w-32 bg-[#9b5de5]/30"></div>
            <h2 className="text-2xl font-bold uppercase tracking-widest text-center">EVERYTHING IN BASIC, PLUS</h2>
            <div className="h-[1px] w-16 md:w-32 bg-[#9b5de5]/30"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature, index) => (
              <div key={index} className="border border-[#9b5de5]/40 p-8 text-center rounded-sm bg-[#9b5de5]/[0.02] hover:bg-[#9b5de5]/10 transition duration-300">
                {feature.icon}
                <h4 className="text-base font-bold uppercase tracking-wider mb-2 text-white">{feature.title}</h4>
                <p className="text-gray-300 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Bar */}
      <section className="border-t border-[#9b5de5]/30 bg-[#111] py-8 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex items-center gap-4">
            <CalendarDays className="w-8 h-8 text-[#9b5de5] flex-shrink-0" />
            <div>
              <h4 className="font-bold text-white text-sm tracking-widest">PRIORITY SUPPORT</h4>
              <p className="text-gray-400 text-xs mt-1">Get priority assistance whenever you need.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <PauseCircle className="w-8 h-8 text-[#9b5de5] flex-shrink-0" />
            <div>
              <h4 className="font-bold text-white text-sm tracking-widest">FREEZE OPTION</h4>
              <p className="text-gray-400 text-xs mt-1">Freeze membership for up to 15 days.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Percent className="w-8 h-8 text-[#9b5de5] flex-shrink-0" />
            <div>
              <h4 className="font-bold text-white text-sm tracking-widest">EXCLUSIVE OFFERS</h4>
              <p className="text-gray-400 text-xs mt-1">Special offers on events, products & more.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <ShieldCheck className="w-8 h-8 text-[#9b5de5] flex-shrink-0" />
            <div>
              <h4 className="font-bold text-white text-sm tracking-widest">YOUR PROGRESS</h4>
              <p className="text-gray-400 text-xs mt-1">Our focus is your transformation.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default EliteMembership;
