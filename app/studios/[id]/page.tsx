'use client';
import { useParams } from 'next/navigation';
import { Suspense } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

function StudioDetailContent() {
  const params = useParams();
  const id = params?.id;

  const studios: Record<string, any> = {
    '1': {
      title: 'Quantum Code & Hardware Lab',
      category: 'Engineering Hub',
      price: 140,
      location: 'Silicon Tech District',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
      description: 'Equipped with high-performance oscilloscopes, FPGA development boards, and advanced cleanroom soldering stations. Perfect for hardware engineers and embedded system developers.',
      securityDeposit: 300,
      maxCapacity: 12,
    },
    '2': {
      title: 'Apex Innovation & Prototype Workspace',
      category: 'R&D Workshop',
      price: 115,
      location: 'Global Science Park',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
      description: 'Collaborative engineering floor designed for hardware prototyping, 3D printing farms, and rapid testing environments.',
      securityDeposit: 250,
      maxCapacity: 15,
    },
    '3': {
      title: 'Nexus Circuit & Electronics Arena',
      category: 'Hardware Lab',
      price: 150,
      location: 'Tech Boulevard, Floor 4',
      rating: 4.95,
      image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80',
      description: 'Advanced electronics testing arena featuring multi-meter arrays, logic analyzers, and DC power supplies.',
      securityDeposit: 350,
      maxCapacity: 10,
    },
    '4': {
      title: 'Vertex Collaborative Tech Bay',
      category: 'Engineering Studio',
      price: 125,
      location: 'Innovation Hub North',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
      description: 'Collaborative tech bay designed for software development teams, code reviews, and high-speed multi-display workstation setups.',
      securityDeposit: 200,
      maxCapacity: 8,
    },
    '5': {
      title: 'Pinnacle Robotics & Automation Floor',
      category: 'Tech Workshop',
      price: 200,
      location: 'Future Tech Sector',
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
      description: 'Spacious robotic testing arena with safety netting, overhead gantries, and precision calibration tools for advanced automation.',
      securityDeposit: 400,
      maxCapacity: 20,
    },
    '6': {
      title: 'Synthetix Design & Media Deck',
      category: 'Creative Workspace',
      price: 180,
      location: 'Downtown Design Center',
      rating: 4.85,
      
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
      description: 'Creative workspace tailored for digital artists, UI/UX design squads, and media content creators featuring high-end rendering terminals.',
      securityDeposit: 300,
      maxCapacity: 14,
    },
  };

  const studio = studios[id as string] || studios['1'];

  return (
    <main className="bg-[#0B0F19] min-h-screen flex flex-col justify-between text-slate-100">
      <div>
        <Navbar />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          <div className="space-y-3">
            <span className="text-xs px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 font-semibold uppercase">{studio.category}</span>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">{studio.title}</h1>
            <p className="text-sm text-slate-400">📍 {studio.location} • ⭐ {studio.rating} Rating</p>
          </div>

          <div className="h-96 w-full rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-950">
            <img 
              src={studio.image} 
              alt={studio.title} 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl space-y-4 shadow-xl">
                <h3 className="text-lg font-bold text-white">About This Workspace</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{studio.description}</p>
              </div>

              <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl space-y-4 shadow-xl">
                <h3 className="text-lg font-bold text-white">Features & Specifications</h3>
                <ul className="grid grid-cols-2 gap-3 text-xs text-slate-300">
                  <li>✅ High-Speed Fiber Internet</li>
                  <li>✅ Climate Controlled HVAC</li>
                  <li>✅ Secure Keycard Access</li>
                  <li>✅ Professional Equipment Support</li>
                </ul>
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl space-y-6 shadow-xl h-fit">
              <div>
                <p className="text-xs text-slate-400">Hourly Rate</p>
                <p className="text-3xl font-extrabold text-cyan-400">${studio.price} <span className="text-xs text-slate-400 font-normal">/ hr</span></p>
              </div>

              <div className="space-y-2 text-xs text-slate-300 border-t border-slate-800 pt-4">
                <div className="flex justify-between">
                  <span>Security Deposit:</span>
                  <span className="font-semibold">${studio.securityDeposit}</span>
                </div>
                <div className="flex justify-between">
                  <span>Max Capacity:</span>
                  <span className="font-semibold">{studio.maxCapacity} Persons</span>
                </div>
              </div>

              <button 
                onClick={() => alert('Booking feature is ready for next step!')}
                className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition shadow-lg shadow-cyan-500/20"
              >
                Book This Studio
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}

export default function StudioDetailsPage() {
  return (
    <Suspense fallback={<div className="bg-[#0B0F19] min-h-screen text-white flex items-center justify-center">Loading studio details...</div>}>
      <StudioDetailContent />
    </Suspense>
  );
}