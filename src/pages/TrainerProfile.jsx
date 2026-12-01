import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Users, Award, Globe, Clock, CheckCircle, Quote } from 'lucide-react';

const TrainerProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trainer, setTrainer] = useState(null);
  const [loading, setLoading] = useState(true);

  // Booking Form State
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [sessionType, setSessionType] = useState('in-person');

  const availableTimes = ['06:00 AM', '08:00 AM', '10:00 AM', '04:00 PM', '06:00 PM'];
  const sessionPrice = 85; // Fixed price for this example

  useEffect(() => {
    const fetchTrainer = async () => {
      try {
        const response = await fetch(`/api/trainers/${id}`);
        if (!response.ok) throw new Error('Failed to fetch trainer');
        const data = await response.json();
        setTrainer(data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching trainer:', err);
        // Dummy data fallback
        const dummyTrainers = {
          '1': {
            _id: '1',
            name: 'Marcus Thorne',
            title: 'Elite Strength Coach',
            experience: '10+ Years',
            rating: 4.9,
            clientCount: 120,
            languages: ['English', 'Spanish'],
            specializations: ['Strength', 'Muscle Building', 'Powerlifting'],
            certifications: ['ISSA Certified Personal Trainer', 'NASM Performance Enhancement', 'CrossFit Level 2'],
            bio: 'Marcus has spent over a decade helping athletes and everyday people build raw strength and muscle mass. His scientifically-backed approach guarantees results for those willing to put in the work.',
            philosophy: 'Strength is the foundation of all physical capability. Build the foundation, and the rest will follow.',
            photo: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80'
          },
          '2': {
            _id: '2',
            name: 'Sarah Jenkins',
            title: 'HIIT & Cardio Specialist',
            experience: '7 Years',
            rating: 4.8,
            clientCount: 85,
            languages: ['English'],
            specializations: ['HIIT', 'Weight Loss', 'Cardio', 'Endurance'],
            certifications: ['ACE Personal Trainer', 'Precision Nutrition Level 1'],
            bio: 'Sarah brings high energy and intense motivation to every session. If you are looking to shed fat and build unbreakable cardiovascular endurance, she is the coach for you.',
            philosophy: 'Your body can stand almost anything. It’s your mind that you have to convince.',
            photo: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80'
          },
          '3': {
            _id: '3',
            name: 'David Chen',
            title: 'Yoga & Mobility Master',
            experience: '12 Years',
            rating: 5.0,
            clientCount: 200,
            languages: ['English', 'Mandarin'],
            specializations: ['Yoga', 'Mobility', 'Rehabilitation'],
            certifications: ['RYT 500', 'FMS Level 2 Specialist'],
            bio: 'David specializes in movement quality, pain-free performance, and mindfulness. He works with lifters to improve their range of motion and prevent injuries.',
            philosophy: 'True strength requires true flexibility. Move well before you move heavy.',
            photo: 'https://images.unsplash.com/photo-1607962837359-5e7e89f86776?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80'
          }
        };
        setTrainer(dummyTrainers[id] || dummyTrainers['1']);
        setLoading(false);
      }
    };
    fetchTrainer();
  }, [id]);

  const handleBooking = (e) => {
    e.preventDefault();
    if (!date || !time) {
      alert("Please select a date and time for your session.");
      return;
    }
    
    // Save to localStorage
    localStorage.setItem('checkoutType', 'trainer');
    localStorage.setItem('checkoutAmount', sessionPrice.toString());
    localStorage.setItem('checkoutTrainerId', trainer._id);
    localStorage.setItem('checkoutDate', date);
    localStorage.setItem('checkoutTime', time);
    localStorage.setItem('checkoutSessionType', sessionType);

    navigate('/payment');
  };

  if (loading || !trainer) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-[#e5a755]">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#e5a755]"></div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen pt-24 pb-16 text-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Photo & Quick Info */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl mb-8 relative">
              <img 
                src={trainer.photo} 
                alt={trainer.name} 
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <h1 className="text-3xl font-extrabold mb-1">{trainer.name}</h1>
                <p className="text-[#e5a755] font-semibold text-lg">{trainer.title}</p>
              </div>
            </div>

            {/* Quick Info Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 flex flex-col items-center text-center">
                <Users className="w-6 h-6 text-[#e5a755] mb-2" />
                <span className="text-xl font-bold">{trainer.clientCount}+</span>
                <span className="text-xs text-gray-400 uppercase tracking-wider">Clients</span>
              </div>
              <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 flex flex-col items-center text-center">
                <Award className="w-6 h-6 text-[#e5a755] mb-2" />
                <span className="text-xl font-bold">{trainer.experience}</span>
                <span className="text-xs text-gray-400 uppercase tracking-wider">Experience</span>
              </div>
              <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 flex flex-col items-center text-center">
                <Star className="w-6 h-6 text-[#e5a755] fill-[#e5a755] mb-2" />
                <span className="text-xl font-bold">{trainer.rating} / 5.0</span>
                <span className="text-xs text-gray-400 uppercase tracking-wider">Rating</span>
              </div>
              <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 flex flex-col items-center text-center">
                <Globe className="w-6 h-6 text-[#e5a755] mb-2" />
                <span className="text-md font-bold">{trainer.languages?.join(', ') || 'English'}</span>
                <span className="text-xs text-gray-400 uppercase tracking-wider">Languages</span>
              </div>
            </div>
          </div>

          {/* Right Column: Details & Booking Form */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Bio & Badges */}
            <section>
              <h2 className="text-2xl font-bold mb-4 uppercase tracking-wider border-b border-zinc-800 pb-2">About {trainer.name.split(' ')[0]}</h2>
              <p className="text-gray-300 leading-relaxed text-lg mb-6">
                {trainer.bio}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {trainer.specializations?.map(spec => (
                  <span key={spec} className="bg-zinc-800 text-[#e5a755] px-3 py-1 rounded-full text-sm font-medium border border-zinc-700">
                    {spec}
                  </span>
                ))}
              </div>

              <div className="bg-zinc-900/50 p-6 rounded-xl border-l-4 border-[#e5a755]">
                <Quote className="w-8 h-8 text-zinc-700 mb-2" />
                <p className="text-xl italic text-gray-200 font-serif">"{trainer.philosophy}"</p>
              </div>
            </section>

            {/* Certifications */}
            <section>
              <h2 className="text-2xl font-bold mb-4 uppercase tracking-wider border-b border-zinc-800 pb-2">Certifications</h2>
              <ul className="space-y-3">
                {trainer.certifications?.map((cert, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-300">
                    <CheckCircle className="w-5 h-5 text-[#e5a755] flex-shrink-0" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Booking Form */}
            <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#e5a755] opacity-5 rounded-bl-[100px]"></div>
              
              <h2 className="text-2xl font-bold mb-6 uppercase tracking-wider flex items-center gap-2">
                <Clock className="w-6 h-6 text-[#e5a755]" />
                Book a Session
              </h2>

              <form onSubmit={handleBooking} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Date Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wide">Select Date</label>
                    <input 
                      type="date" 
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#e5a755] focus:ring-1 focus:ring-[#e5a755] transition-colors"
                    />
                  </div>

                  {/* Time Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wide">Available Times</label>
                    <select 
                      required
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#e5a755] focus:ring-1 focus:ring-[#e5a755] transition-colors"
                    >
                      <option value="">Choose a slot</option>
                      {availableTimes.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  {/* Session Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wide">Session Type</label>
                    <select 
                      value={sessionType}
                      onChange={(e) => setSessionType(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#e5a755] focus:ring-1 focus:ring-[#e5a755] transition-colors"
                    >
                      <option value="in-person">In-Person (Gym)</option>
                      <option value="virtual">Virtual (Zoom)</option>
                    </select>
                  </div>

                  {/* Duration (Read-only) */}
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2 uppercase tracking-wide">Duration</label>
                    <div className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-gray-400 cursor-not-allowed">
                      60 Minutes
                    </div>
                  </div>
                </div>

                {/* Price & Submit */}
                <div className="pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div>
                    <p className="text-gray-400 text-sm uppercase tracking-wide mb-1">Session Price</p>
                    <p className="text-3xl font-bold text-[#e5a755]">${sessionPrice}</p>
                  </div>
                  
                  <button 
                    type="submit"
                    className="w-full sm:w-auto bg-[#e5a755] text-black px-10 py-4 rounded-lg font-extrabold text-lg uppercase tracking-wider hover:bg-[#d49644] transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(229,167,85,0.4)]"
                  >
                    Confirm Booking
                  </button>
                </div>
              </form>
            </section>
          </div>
        </div>

        {/* Member Reviews (Static) */}
        <div className="mt-20 pt-16 border-t border-zinc-900">
          <h2 className="text-3xl font-extrabold mb-10 text-center uppercase tracking-wider">Client <span className="text-[#e5a755]">Reviews</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
              <div className="flex text-[#e5a755] mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-gray-300 italic mb-4">"Training with {trainer.name.split(' ')[0]} completely changed my perspective on fitness. Highly recommended for anyone serious about results."</p>
              <p className="font-bold">- Alex M.</p>
            </div>
            <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
              <div className="flex text-[#e5a755] mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-gray-300 italic mb-4">"The attention to detail and personalized programming is unmatched. Worth every penny."</p>
              <p className="font-bold">- Jessica T.</p>
            </div>
            <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
              <div className="flex text-[#e5a755] mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-gray-300 italic mb-4">"Pushes me past my limits every single session while making sure my form is perfect."</p>
              <p className="font-bold">- Ryan B.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TrainerProfile;
