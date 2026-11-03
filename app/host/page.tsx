'use client';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function HostPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="bg-[#0B0F19] min-h-screen flex flex-col justify-between text-slate-100">
      <div>
        <Navbar />

        <div className="max-w-2xl mx-auto px-4 py-12">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-8 shadow-xl space-y-6">
            <div className="space-y-2">
              <span className="text-cyan-400 text-xs font-semibold uppercase tracking-widest">Partner With Us</span>
              <h1 className="text-2xl font-extrabold text-white">Host Your Studio or Lab</h1>
              <p className="text-slate-400 text-sm">List your workspace on EngiHub and start earning from professional creators and engineers.</p>
            </div>

            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <div className="text-4xl">🚀</div>
                <h3 className="text-xl font-bold text-cyan-400">Submission Successful!</h3>
                <p className="text-xs text-slate-300">Your lab details have been sent for review.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Studio / Lab Name</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. Advanced Robotics Bay"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">Category</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-500">
                    <option>Engineering Hub</option>
                    <option>R&D Workshop</option>
                    <option>Hardware Lab</option>
                    <option>Creative Workspace</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Hourly Rate ($)</label>
                    <input 
                      type="number" 
                      required 
                      placeholder="150"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Location</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="Silicon District"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition shadow-lg shadow-cyan-500/20 mt-4"
                >
                  Submit Listing
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}