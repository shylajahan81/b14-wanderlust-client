'use client';
import { useState } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function StudiosPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // ৬টি স্টুডিওর সম্পূর্ণ ডেটা (এখানে ৬ নম্বরের ছবিটি ঠিক করা হয়েছে)
  const studios = [
    {
      _id: '1',
      title: 'Quantum Code & Hardware Lab',
      category: 'Engineering Hub',
      price: 140,
      location: 'Silicon Tech District',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    },
    {
      _id: '2',
      title: 'Apex Innovation & Prototype Workspace',
      category: 'R&D Workshop',
      price: 115,
      location: 'Global Science Park',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    },
    {
      _id: '3',
      title: 'Nexus Circuit & Electronics Arena',
      category: 'Hardware Lab',
      price: 150,
      location: 'Tech Boulevard, Floor 4',
      rating: 4.95,
      image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80',
    },
    {
      _id: '4',
      title: 'Vertex Collaborative Tech Bay',
      category: 'Engineering Studio',
      price: 125,
      location: 'Innovation Hub North',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
    },
    {
      _id: '5',
      title: 'Pinnacle Robotics & Automation Floor',
      category: 'Tech Workshop',
      price: 200,
      location: 'Future Tech Sector',
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
    },
    {
      _id: '6',
      title: 'Synthetix Design & Media Deck',
      category: 'Creative Workspace',
      price: 180,
      location: 'Downtown Design Center',
      rating: 4.85,
      
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    },
  ];

  const filteredStudios = studios.filter((studio) => {
    const matchesSearch = studio.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          studio.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || studio.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="bg-[#0B0F19] min-h-screen flex flex-col justify-between text-slate-100">
      <div>
        <Navbar />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-cyan-400 text-xs font-semibold uppercase tracking-widest">Explore Workspaces</span>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">Available Creative & Tech Studios</h1>
            <p className="text-slate-400 text-sm">Discover professional labs, stages, and creative suites tailored for your projects.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStudios.map((studio) => (
              <div key={studio._id} className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between hover:border-cyan-500/40 transition">
                <div>
                  <div 
                    className="h-48 w-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${studio.image})` }}
                  ></div>
                  <div className="p-5 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 font-semibold uppercase">{studio.category}</span>
                      <span className="text-xs text-slate-400 font-medium">⭐ {studio.rating}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white line-clamp-1">{studio.title}</h3>
                    <p className="text-xs text-slate-400">📍 {studio.location}</p>
                    <p className="text-cyan-400 font-extrabold text-base">${studio.price}<span className="text-xs text-slate-400 font-normal"> / hr</span></p>
                  </div>
                </div>

                <div className="p-5 pt-0 mt-4">
                  <Link 
                    href={`/studios/${studio._id}`}
                    className="block w-full py-2.5 text-center rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 text-xs font-bold transition border border-cyan-500/20"
                  >
                    View Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}