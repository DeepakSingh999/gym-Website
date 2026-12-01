import { ArrowRight, Activity, Users, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/70 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
            alt="Gym Hero" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-16">
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tight mb-6 text-white">
            Unleash Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">True Potential</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-medium">
            Join the most elite fitness facility in the city. State-of-the-art equipment, expert trainers, and a community that pushes you to be your best.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/memberships" className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-md font-bold uppercase tracking-widest transition flex items-center justify-center gap-2">
              Start Free Trial <ArrowRight size={20} />
            </Link>
            <Link to="/classes" className="bg-transparent border-2 border-white hover:bg-white hover:text-black text-white px-8 py-4 rounded-md font-bold uppercase tracking-widest transition flex items-center justify-center">
              View Classes
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-dark-lighter px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-4">Why Choose <span className="text-primary">Us?</span></h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-dark p-8 rounded-xl border border-gray-800 hover:border-primary transition group">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition text-primary">
                <Activity size={32} />
              </div>
              <h3 className="text-2xl font-bold uppercase mb-4">Premium Equipment</h3>
              <p className="text-gray-400">
                Train with the latest and greatest fitness technology. From free weights to advanced cardio machines, we have everything you need.
              </p>
            </div>
            
            <div className="bg-dark p-8 rounded-xl border border-gray-800 hover:border-primary transition group">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition text-primary">
                <Users size={32} />
              </div>
              <h3 className="text-2xl font-bold uppercase mb-4">Expert Trainers</h3>
              <p className="text-gray-400">
                Our certified personal trainers are dedicated to helping you achieve your specific fitness goals with personalized plans.
              </p>
            </div>
            
            <div className="bg-dark p-8 rounded-xl border border-gray-800 hover:border-primary transition group">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition text-primary">
                <Trophy size={32} />
              </div>
              <h3 className="text-2xl font-bold uppercase mb-4">Supportive Community</h3>
              <p className="text-gray-400">
                Surround yourself with like-minded individuals who will motivate, inspire, and push you to reach new heights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary z-0">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-30"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl md:text-5xl font-black uppercase text-white mb-6">Ready to transform your life?</h2>
          <p className="text-xl text-white/90 mb-10 font-medium">Join today and get your first month for only ₹1. No hidden fees. No commitments.</p>
          <Link to="/memberships" className="bg-white text-primary hover:bg-black hover:text-white px-10 py-5 rounded-md font-black uppercase tracking-widest transition inline-block text-lg shadow-xl">
            Claim Offer Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
