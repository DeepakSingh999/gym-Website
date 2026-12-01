import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Star, Users, Award } from 'lucide-react';

const Trainers = () => {
  const [trainers, setTrainers] = useState([]);
  const [filteredTrainers, setFilteredTrainers] = useState([]);
  const [filter, setFilter] = useState('All Trainers');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const categories = ['All Trainers', 'Strength', 'Muscle Building', 'Yoga', 'Cardio', 'HIIT', 'Weight Loss'];

  useEffect(() => {
    const fetchTrainers = async () => {
      try {
        const response = await fetch('/api/trainers');
        if (!response.ok) throw new Error('Failed to fetch trainers');
        const data = await response.json();
        setTrainers(data);
        setFilteredTrainers(data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching trainers:', err);
        // Fallback dummy data if backend is not ready
        const dummyData = [
          {
            _id: '1',
            name: 'Marcus Thorne',
            title: 'Elite Strength Coach',
            experience: '10+ Years',
            rating: 4.9,
            clientCount: 120,
            specializations: ['Strength', 'Muscle Building'],
            photo: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
          },
          {
            _id: '2',
            name: 'Sarah Jenkins',
            title: 'HIIT & Cardio Specialist',
            experience: '7 Years',
            rating: 4.8,
            clientCount: 85,
            specializations: ['HIIT', 'Weight Loss', 'Cardio'],
            photo: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
          },
          {
            _id: '3',
            name: 'David Chen',
            title: 'Yoga & Mobility Master',
            experience: '12 Years',
            rating: 5.0,
            clientCount: 200,
            specializations: ['Yoga', 'Mobility'],
            photo: 'https://images.unsplash.com/photo-1607962837359-5e7e89f86776?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
          }
        ];
        setTrainers(dummyData);
        setFilteredTrainers(dummyData);
        setLoading(false);
      }
    };
    fetchTrainers();
  }, []);

  useEffect(() => {
    if (filter === 'All Trainers') {
      setFilteredTrainers(trainers);
    } else {
      setFilteredTrainers(
        trainers.filter(t => t.specializations && t.specializations.includes(filter))
      );
    }
  }, [filter, trainers]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-[#e5a755]">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#e5a755]"></div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen pt-24 pb-16 text-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold uppercase tracking-wider mb-4">
            Expert <span className="text-[#e5a755]">Trainers</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Train with the best. Our elite coaches are dedicated to pushing your limits and helping you achieve greatness.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full border transition-all duration-300 font-medium ${
                filter === cat
                  ? 'bg-[#e5a755] text-black border-[#e5a755]'
                  : 'bg-transparent text-gray-400 border-gray-700 hover:border-[#e5a755] hover:text-[#e5a755]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTrainers.map((trainer) => (
            <div 
              key={trainer._id} 
              className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-[#e5a755] transition-all duration-300 group"
            >
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={trainer.photo || "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white mb-1">{trainer.name}</h3>
                  <p className="text-[#e5a755] font-medium">{trainer.title}</p>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-center mb-6 text-sm text-gray-300">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#e5a755]" />
                    <span>{trainer.experience}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#e5a755]" />
                    <span>{trainer.clientCount}+ Clients</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-[#e5a755] fill-[#e5a755]" />
                    <span>{trainer.rating}</span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Link 
                    to={`/trainers/${trainer._id}`}
                    className="flex-1 text-center py-3 border border-zinc-700 text-white rounded-lg hover:border-[#e5a755] hover:text-[#e5a755] transition-colors font-semibold uppercase text-sm tracking-wider"
                  >
                    View Profile
                  </Link>
                  <button 
                    onClick={() => navigate(`/trainers/${trainer._id}`)}
                    className="flex-1 bg-[#e5a755] text-black py-3 rounded-lg font-bold hover:bg-[#d49644] transition-colors uppercase text-sm tracking-wider"
                  >
                    Book Session
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredTrainers.length === 0 && (
          <div className="text-center text-gray-500 py-12">
            No trainers found for this category.
          </div>
        )}

      </div>
    </div>
  );
};

export default Trainers;
