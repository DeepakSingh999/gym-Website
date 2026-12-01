import { useState } from 'react';
import { Calendar, Clock, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Classes = () => {
  const [filter, setFilter] = useState('All');

  const classes = [
    {
      id: 1,
      name: "CrossFit Intensity",
      trainer: "Alex Johnson",
      time: "06:00 AM - 07:00 AM",
      category: "Strength",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      spots: 5
    },
    {
      id: 2,
      name: "Power Yoga Flow",
      trainer: "Sarah Chen",
      time: "08:00 AM - 09:00 AM",
      category: "Flexibility",
      image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      spots: 12
    },
    {
      id: 3,
      name: "HIIT Cardio Blast",
      trainer: "Marcus Williams",
      time: "05:30 PM - 06:15 PM",
      category: "Cardio",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      spots: 2
    },
    {
      id: 4,
      name: "Core Crusher",
      trainer: "Elena Rodriguez",
      time: "06:30 PM - 07:15 PM",
      category: "Strength",
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      spots: 8
    },
    {
      id: 5,
      name: "Olympic Weightlifting",
      trainer: "David Kim",
      time: "07:30 PM - 08:30 PM",
      category: "Strength",
      image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      spots: 4
    },
    {
      id: 6,
      name: "Recovery & Mobility",
      trainer: "Sarah Chen",
      time: "08:30 PM - 09:15 PM",
      category: "Flexibility",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      spots: 15
    }
  ];

  const categories = ['All', 'Strength', 'Cardio', 'Flexibility'];

  const filteredClasses = filter === 'All' 
    ? classes 
    : classes.filter(c => c.category === filter);

  return (
    <div className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black uppercase mb-4">Training <span className="text-primary">Classes</span></h1>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            From high-intensity interval training to restorative yoga, find the perfect class to push your limits and achieve your goals.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
             <button
               key={cat}
               onClick={() => setFilter(cat)}
               className={`px-6 py-2 rounded-full font-bold uppercase tracking-wider text-sm transition ${
                 filter === cat 
                   ? 'bg-primary text-white' 
                   : 'bg-dark-lighter text-gray-400 hover:text-white hover:bg-gray-800'
               }`}
             >
               {cat}
             </button>
          ))}
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredClasses.map(cls => (
            <div key={cls.id} className="bg-dark-lighter rounded-xl overflow-hidden border border-gray-800 group hover:border-primary transition duration-300">
              <div className="h-56 relative overflow-hidden">
                <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-xs font-bold z-10 uppercase tracking-wider">
                  {cls.category}
                </div>
                <img 
                  src={cls.image} 
                  alt={cls.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700 opacity-80 group-hover:opacity-100"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold uppercase mb-4 group-hover:text-primary transition">{cls.name}</h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-gray-400">
                    <User size={18} className="text-primary mr-3" />
                    <span>{cls.trainer}</span>
                  </div>
                  <div className="flex items-center text-gray-400">
                    <Clock size={18} className="text-primary mr-3" />
                    <span>{cls.time}</span>
                  </div>
                  <div className="flex items-center text-gray-400">
                    <Calendar size={18} className="text-primary mr-3" />
                    <span>{cls.spots} spots remaining</span>
                  </div>
                </div>

                <Link 
                  to={`/book-spot/${cls.id}`}
                  className="w-full py-3 rounded-md font-bold uppercase tracking-wider transition border-2 border-primary text-primary hover:bg-primary hover:text-white flex items-center justify-center gap-2"
                >
                  Book Spot <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Classes;
