'use client';
import { useState } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function MyListingsPage() {

  const [listings, setListings] = useState([
    {
      _id: '1',
      title: 'Quantum Code & Hardware Lab',
      category: 'Engineering Hub',
      price: 140,
      location: 'Silicon Tech District',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    },
    {
      _id: '2',
      title: 'Apex Innovation & Prototype Workspace',
      category: 'R&D Workshop',
      price: 115,
      location: 'Global Science Park',
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    }
  ]);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleDeleteClick = (id: string) => {
    setSelectedId(id);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (selectedId) {
      setListings(listings.filter(item => item._id !== selectedId));
      setDeleteModalOpen(false);
      setSelectedId(null);
    }
  };

  return (
    <main className="bg-[#0B0F19] min-h-screen flex flex-col justify-between text-slate-100 relative">
      <div>
        <Navbar />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <span className="text-cyan-400 text-xs font-semibold uppercase tracking-widest">Creator Dashboard</span>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">My Studio Listings</h1>
            </div>
            <Link 
              href="/add-studio" 
              className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition shadow-lg shadow-cyan-500/20"
            >
              + Host New Studio
            </Link>
          </div>

          {listings.length === 0 ? (
            <div className="text-center py-20 bg-slate-900/40 border border-slate-800 rounded-2xl">
              <p className="text-slate-400 text-sm">You haven't hosted any studios yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {listings.map((studio) => (
                <div key={studio._id} className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between">
                  <div>
                    <div 
                      className="h-48 w-full bg-cover bg-center"
                      style={{ backgroundImage: `url(${studio.image})` }}
                    ></div>
                    <div className="p-5 space-y-2">
                      <span className="text-xs px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 font-semibold uppercase">{studio.category}</span>
                      <h3 className="text-lg font-bold text-white line-clamp-1">{studio.title}</h3>
                      <p className="text-xs text-slate-400">📍 {studio.location}</p>
                      <p className="text-cyan-400 font-extrabold text-base">${studio.price}<span className="text-xs text-slate-400 font-normal"> / hr</span></p>
                    </div>
                  </div>

                  <div className="p-5 pt-0 flex items-center gap-3 border-t border-slate-800/80 mt-4 pt-4">
                    <Link 
                      href={`/studios/edit/${studio._id}`}
                      className="flex-1 py-2 text-center rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition"
                    >
                      Update
                    </Link>
                    <button 
                      onClick={() => handleDeleteClick(studio._id)}
                      className="flex-1 py-2 text-center rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-semibold transition border border-red-500/20"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-2xl p-6 space-y-6 shadow-2xl text-center">
            <h3 className="text-lg font-bold text-white">Delete Confirmation</h3>
            <p className="text-xs text-slate-400">Are you sure you want to delete this studio listing? This action cannot be undone.</p>
            
            <div className="flex gap-3">
              <button 
                onClick={() => setDeleteModalOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition"
              >
                Cancel
              </button>
              <button 
                onClick={confirmDelete}
                className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-400 text-slate-950 text-xs font-bold transition shadow-lg shadow-red-500/20"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}