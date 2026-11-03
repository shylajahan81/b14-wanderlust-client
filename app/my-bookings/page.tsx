'use client';
import { useState } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function MyBookingsPage() {
  
  const initialBookings = [
    {
      id: 'b1',
      studioTitle: 'Quantum Code & Hardware Lab',
      category: 'Engineering Hub',
      date: '2026-06-15',
      duration: 3,
      totalPrice: 420,
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
      status: 'Confirmed',
    },
    {
      id: 'b2',
      studioTitle: 'Apex Innovation & Prototype Workspace',
      category: 'R&D Workshop',
      date: '2026-06-18',
      duration: 4,
      totalPrice: 460,
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
      status: 'Confirmed',
    },
    {
      id: 'b3',
      studioTitle: 'Nexus Circuit & Electronics Arena',
      category: 'Hardware Lab',
      date: '2026-06-22',
      duration: 2,
      totalPrice: 300,
      image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80',
      status: 'Pending',
    },
    {
      id: 'b4',
      studioTitle: 'Vertex Collaborative Tech Bay',
      category: 'Engineering Studio',
      date: '2026-06-24',
      duration: 3,
      totalPrice: 375,
      image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
      status: 'Confirmed',
    },
    {
      id: 'b5',
      studioTitle: 'Pinnacle Robotics & Automation Floor',
      category: 'Tech Workshop',
      date: '2026-06-26',
      duration: 4,
      totalPrice: 800,
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
      status: 'Confirmed',
    },
    {
      id: 'b6',
      studioTitle: 'Synthetix Design & Media Deck',
      category: 'Creative Workspace',
      date: '2026-06-28',
      duration: 5,
      totalPrice: 900,
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
      status: 'Pending',
    },
  ];

  const [bookings, setBookings] = useState(initialBookings);

  const handleCancel = (id: string) => {
    if (confirm('Are you sure you want to cancel this booking?')) {
      const updated = bookings.filter((b) => b.id !== id);
      setBookings(updated);
    }
  };

  return (
    <main className="bg-[#0B0F19] min-h-screen flex flex-col justify-between text-slate-100">
      <div>
        <Navbar />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          <div className="space-y-2">
            <span className="text-cyan-400 text-xs font-semibold uppercase tracking-widest">Dashboard</span>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">My Booked Workspaces</h1>
            <p className="text-slate-400 text-sm">Manage your upcoming studio sessions and reservation statuses.</p>
          </div>

          {bookings.length === 0 ? (
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-12 text-center space-y-4">
              <p className="text-slate-400 text-sm">You have no active studio bookings right now.</p>
              <Link 
                href="/studios"
                className="inline-block px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition"
              >
                Explore Studios
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {bookings.map((booking) => (
                <div 
                  key={booking.id}
                  className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-xl hover:border-slate-700 transition"
                >
                  <div className="flex items-center gap-4">
                    <img 
                      src={booking.image} 
                      alt={booking.studioTitle}
                      className="h-20 w-28 rounded-xl object-cover shrink-0 border border-slate-800"
                    />
                    <div className="space-y-1">
                      <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 font-semibold uppercase">{booking.category}</span>
                      <h3 className="text-base font-bold text-white">{booking.studioTitle}</h3>
                      <p className="text-xs text-slate-400">📅 Date: {booking.date} • ⏱️ Duration: {booking.duration} Hours</p>
                    </div>
                  </div>

                  <div className="flex sm:flex-col justify-between items-end w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-800 gap-3">
                    <div className="text-left sm:text-right">
                      <p className="text-[10px] text-slate-400">Total Price</p>
                      <p className="text-lg font-extrabold text-cyan-400">${booking.totalPrice}</p>
                    </div>

                    <div className="flex gap-2 items-center">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                        booking.status === 'Confirmed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}>
                        {booking.status}
                      </span>
                      <button 
                        onClick={() => handleCancel(booking.id)}
                        className="text-xs px-3 py-1 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 font-semibold transition border border-rose-500/20"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}