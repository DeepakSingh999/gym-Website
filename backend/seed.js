require('dotenv').config({ path: __dirname + '/.env' });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Trainer = require('./models/Trainer');

mongoose.connect(process.env.MONGODB_URI).then(async () => {
  console.log('Connected to DB for seeding...');
  
  await User.deleteMany({});
  await Trainer.deleteMany({});
  
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash('password123', salt);
  
  await User.create({
    name: 'Admin User',
    email: 'admin@ironforge.com',
    phone: '9999999999',
    password: hashedPassword,
    role: 'admin',
    memberId: 'IFB-2026-00001',
    activePlan: 'elite',
    planExpiry: new Date(new Date().setFullYear(new Date().getFullYear() + 1))
  });
  
  await User.create({
    name: 'Test User',
    email: 'test@user.com',
    phone: '8888888888',
    password: hashedPassword,
    role: 'user',
    memberId: 'IFB-2026-00002',
    activePlan: 'pro',
    planExpiry: new Date(new Date().setFullYear(new Date().getFullYear() + 1))
  });
  
  await Trainer.create([
    {
      name: 'Alex Johnson',
      title: 'Strength & Conditioning Coach',
      experience: '8+ Years',
      rating: 4.9,
      clientCount: '500+',
      pricePerSession: 1499,
      status: 'Active',
      specializations: ['Strength', 'Muscle Building', 'Fat Loss', 'Functional Training'],
      photo: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80',
      bio: 'Alex is a certified strength and conditioning coach with over 8 years of experience transforming lives. He believes in smart training, consistency and discipline to help you achieve your fitness goals.',
      philosophy: 'I believe fitness is not about being better than someone else, it\'s about being better than you used to be.',
      certifications: ['Certified Personal Trainer (ACE)', 'Strength & Conditioning Specialist', 'CrossFit Level 2 Trainer', 'Nutrition Fundamentals Certification'],
      availableSlots: [
        { day: 'MONDAY', slots: ['06:00 AM', '07:00 AM', '06:00 PM', '07:00 PM'] },
        { day: 'TUESDAY', slots: ['06:00 AM', '07:00 AM', '06:00 PM', '07:00 PM'] }
      ]
    },
    {
      name: 'Rahul Sharma',
      title: 'Bodybuilding Specialist',
      experience: '6+ Years',
      rating: 4.8,
      clientCount: '300+',
      pricePerSession: 1200,
      status: 'Active',
      specializations: ['Muscle Building', 'Strength', 'Sports Conditioning'],
      photo: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
      bio: 'Rahul specializes in hyperthrophy and professional bodybuilding preparation. His meticulous approach to form and progressive overload ensures maximum muscle growth.',
      philosophy: 'No excuses, just execution. Building muscle takes time, patience, and absolute dedication.',
      certifications: ['Certified Bodybuilding Coach', 'Sports Nutrition Expert'],
      availableSlots: [
        { day: 'MONDAY', slots: ['08:00 AM', '09:00 AM', '05:00 PM'] },
        { day: 'WEDNESDAY', slots: ['08:00 AM', '09:00 AM', '05:00 PM'] }
      ]
    },
    {
      name: 'Priya Mehta',
      title: 'Weight Loss Expert',
      experience: '5+ Years',
      rating: 4.9,
      clientCount: '400+',
      pricePerSession: 1300,
      status: 'Active',
      specializations: ['Weight Loss', 'HIIT', 'Cardio'],
      photo: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=800&q=80',
      bio: 'Priya is passionate about helping people reclaim their health through effective weight loss strategies. Her high-energy HIIT sessions are famous for burning maximum calories.',
      philosophy: 'Transform your mind, and your body will follow. Consistency is the key to lasting weight loss.',
      certifications: ['Weight Management Specialist', 'HIIT Certification (ISSA)'],
      availableSlots: [
        { day: 'TUESDAY', slots: ['07:00 AM', '08:00 AM', '06:00 PM'] },
        { day: 'THURSDAY', slots: ['07:00 AM', '08:00 AM', '06:00 PM'] }
      ]
    },
    {
      name: 'Ananya Verma',
      title: 'Yoga & Wellness Coach',
      experience: '4+ Years',
      rating: 4.8,
      clientCount: '250+',
      pricePerSession: 1000,
      status: 'Active',
      specializations: ['Yoga', 'Mobility', 'Flexibility'],
      photo: 'https://images.unsplash.com/photo-1607962837359-5e7e89f86776?auto=format&fit=crop&w=800&q=80',
      bio: 'Ananya focuses on holistic wellness, combining physical yoga postures with breathwork and meditation to build both physical and mental resilience.',
      philosophy: 'Yoga is the journey of the self, through the self, to the self. Find balance in every breath.',
      certifications: ['200HR Registered Yoga Teacher', 'Mobility Specialist'],
      availableSlots: [
        { day: 'WEDNESDAY', slots: ['06:00 AM', '07:00 AM', '05:00 PM'] },
        { day: 'FRIDAY', slots: ['06:00 AM', '07:00 AM', '05:00 PM'] }
      ]
    }
  ]);
  
  console.log('Users and Trainers seeded! You can login with test@user.com or admin@ironforge.com (Password: password123)');
  process.exit();
});
