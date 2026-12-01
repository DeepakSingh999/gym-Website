import { Link } from 'react-router-dom';
import { 
  Dumbbell, ClipboardList, LineChart, CalendarDays, 
  Infinity, Users, Ticket, Lock, 
  Flame, Tags, PauseCircle, Headset,
  ArrowRight, Check
} from 'lucide-react';

const ProMembership = () => {
  const features = [
    {
      icon: <Dumbbell className="w-10 h-10 text-[#d4af37] mb-4 mx-auto" />,
      title: "PERSONAL TRAINER",
      desc: "Get expert guidance and motivation from certified personal trainers."
    },
    {
      icon: <ClipboardList className="w-10 h-10 text-[#d4af37] mb-4 mx-auto" />,
      title: "PERSONALIZED DIET PLAN",
      desc: "Custom diet plans designed for your goals and lifestyle."
    },
    {
      icon: <LineChart className="w-10 h-10 text-[#d4af37] mb-4 mx-auto" />,
      title: "MONTHLY BODY ANALYSIS",
      desc: "Track your progress with detailed body composition reports."
    },
    {
      icon: <CalendarDays className="w-10 h-10 text-[#d4af37] mb-4 mx-auto" />,
      title: "PERSONALIZED WORKOUT",
      desc: "Workout plans tailored specifically for your goals and fitness level."
    },
    {
      icon: <Infinity className="w-10 h-10 text-[#d4af37] mb-4 mx-auto" />,
      title: "UNLIMITED GYM ACCESS",
      desc: "Work out whenever you want with unlimited access to the gym."
    },
    {
      icon: <Users className="w-10 h-10 text-[#d4af37] mb-4 mx-auto" />,
      title: "GROUP FITNESS CLASSES",
      desc: "Join Zumba, Yoga, HIIT, Strength, and more exciting classes."
    },
    {
      icon: <Ticket className="w-10 h-10 text-[#d4af37] mb-4 mx-auto" />,
      title: "2 GUEST PASSES / MONTH",
      desc: "Bring your friends along and enjoy a great workout experience."
    },
    {
      icon: <Lock className="w-10 h-10 text-[#d4af37] mb-4 mx-auto" />,
      title: "PREMIUM LOCKER",
      desc: "Secure your belongings in our premium locker facility."
    },
    {
      icon: <Flame className="w-10 h-10 text-[#d4af37] mb-4 mx-auto" />,
      title: "STEAM & SAUNA",
      desc: "Relax and recover your body."
    },
    {
      icon: <Tags className="w-10 h-10 text-[#d4af37] mb-4 mx-auto" />,
      title: "EXCLUSIVE DISCOUNTS",
      desc: "Special offers on supplements & merchandise."
    },
    {
      icon: <PauseCircle className="w-10 h-10 text-[#d4af37] mb-4 mx-auto" />,
      title: "MEMBERSHIP FREEZE",
      desc: "Freeze your membership for up to 15 days."
    },
    {
      icon: <Headset className="w-10 h-10 text-[#d4af37] mb-4 mx-auto" />,
      title: "PRIORITY SUPPORT",
      desc: "Get priority support from our fitness team."
    }
  ];

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white font-sans selection:bg-[#d4af37] selection:text-black">
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-32 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2000&auto=format&fit=crop" 
            alt="Gym Background" 
            className="w-full h-full object-cover opacity-30 object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/90 to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-[5rem] md:text-[8rem] font-black leading-none text-[#d4af37] tracking-tighter uppercase mb-2">
              PRO
            </h1>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-wider mb-6">
              MEMBERSHIP
            </h2>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] flex-grow bg-white/20"></div>
              <svg className="w-5 h-5 text-[#d4af37] fill-current" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              <div className="h-[1px] flex-grow bg-white/20"></div>
            </div>

            <h3 className="text-2xl md:text-3xl font-light mb-4 tracking-wide">
              TAKE YOUR FITNESS TO THE NEXT LEVEL
            </h3>
            <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-lg leading-relaxed">
              Exclusive features, personal guidance and premium facilities — all in one membership.
            </p>

            <div className="inline-block border border-white/20 p-1 bg-black/50 backdrop-blur-sm">
              <div className="px-8 py-4 border-b border-white/10 flex items-end gap-2 justify-center">
                <span className="text-5xl font-black">₹2,999</span>
                <span className="text-[#d4af37] font-bold text-lg mb-1 tracking-widest">/ MONTH</span>
              </div>
              <Link to="/join/pro" className="w-full bg-[#d4af37] hover:bg-[#b58b2c] text-black font-black uppercase tracking-widest py-4 px-8 flex items-center justify-center gap-3 transition duration-300">
                JOIN PRO NOW <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-wider mb-4">
              EVERYTHING YOU NEED. NOTHING HOLDING YOU BACK.
            </h2>
            <div className="flex items-center justify-center gap-4 max-w-md mx-auto">
              <div className="h-[1px] flex-grow bg-[#d4af37]/30"></div>
              <svg className="w-5 h-5 text-[#d4af37] fill-current" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              <div className="h-[1px] flex-grow bg-[#d4af37]/30"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/10">
            {features.map((feature, index) => (
              <div key={index} className="border-r border-b border-white/10 p-10 text-center hover:bg-white/[0.02] transition duration-300">
                {feature.icon}
                <h4 className="text-lg font-bold uppercase tracking-wider mb-3">{feature.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="border-t border-white/10 relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-3">
          
          <div className="h-64 lg:h-auto relative">
            <img 
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1000&auto=format&fit=crop" 
              alt="Transformation" 
              className="w-full h-full object-cover grayscale opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0a0a0a]/80 to-transparent"></div>
          </div>

          <div className="bg-[#0a0a0a] p-12 lg:p-16 flex flex-col justify-center">
            <h2 className="text-3xl font-black uppercase tracking-wider leading-tight mb-8">
              ONE MEMBERSHIP.<br />COMPLETE TRANSFORMATION.
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <Check className="text-[#d4af37] w-5 h-5 flex-shrink-0" />
                <span className="text-gray-300 text-lg">Build Strength</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="text-[#d4af37] w-5 h-5 flex-shrink-0" />
                <span className="text-gray-300 text-lg">Stay Healthy</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="text-[#d4af37] w-5 h-5 flex-shrink-0" />
                <span className="text-gray-300 text-lg">Improve Endurance</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="text-[#d4af37] w-5 h-5 flex-shrink-0" />
                <span className="text-gray-300 text-lg">Achieve Your Goals</span>
              </div>
            </div>
          </div>

          <div className="bg-[#111] p-12 lg:p-16 flex flex-col justify-center items-center text-center border-t lg:border-t-0 lg:border-l border-white/10">
            <h3 className="text-gray-400 text-xl font-medium tracking-widest mb-2">READY TO BECOME</h3>
            <h2 className="text-4xl font-black text-[#d4af37] uppercase tracking-wider mb-8">YOUR BEST?</h2>
            <Link to="/join/pro" className="w-full bg-[#d4af37] hover:bg-[#b58b2c] text-black font-black uppercase tracking-widest py-4 px-8 flex items-center justify-center gap-3 transition duration-300 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)]">
              JOIN PRO NOW <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

        </div>
      </section>

    </div>
  );
};

export default ProMembership;
