'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function AddStudioPage() {
  const [formData, setFormData] = useState({
    title: '',
    category: 'Photo Studio',
    price: '',
    securityDeposit: '',
    maxCapacity: '',
    location: '',
    image: '',
    amenities: '',
    description: '',
  });

  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);


    setTimeout(() => {
      setLoading(false);
      router.push('/my-listings');
    }, 1000);
  };

  return (
    <main className="bg-[#0B0F19] min-h-screen flex flex-col justify-between text-slate-100">
      <div>
        <Navbar />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          <div className="space-y-2 text-center">
            <span className="text-cyan-400 text-xs font-semibold uppercase tracking-widest">StudioSpace Creator Hub</span>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">Host a New Studio</h1>
            <p className="text-slate-400 text-sm">List your creative space and connect with professional filmmakers, photographers, and podcasters.</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-slate-900/80 border border-slate-800 p-8 rounded-2xl shadow-xl space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-medium">Studio Title</label>
                <input 
                  type="text" 
                  name="title" 
                  required
                  value={formData.title} 
                  onChange={handleChange}
                  placeholder="e.g. Apex Cinema Sound Stage"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-medium">Category</label>
                <select 
                  name="category" 
                  value={formData.category} 
                  onChange={handleChange}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
                >
                  <option value="Photo Studio">Photo Studio</option>
                  <option value="Film Stage">Film Stage</option>
                  <option value="Podcast Lounge">Podcast Lounge</option>
                  <option value="Music Suite">Music Suite</option>
                  <option value="Workshop">Workshop</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-medium">Hourly Rate ($)</label>
                <input 
                  type="number" 
                  name="price" 
                  required
                  value={formData.price} 
                  onChange={handleChange}
                  placeholder="120"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-medium">Security Deposit ($)</label>
                <input 
                  type="number" 
                  name="securityDeposit" 
                  value={formData.securityDeposit} 
                  onChange={handleChange}
                  placeholder="250"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-medium">Max Capacity (Persons)</label>
                <input 
                  type="number" 
                  name="maxCapacity" 
                  value={formData.maxCapacity} 
                  onChange={handleChange}
                  placeholder="15"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-medium">Location / Address</label>
                <input 
                  type="text" 
                  name="location" 
                  required
                  value={formData.location} 
                  onChange={handleChange}
                  placeholder="Silicon Tech District, Floor 3"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-400 font-medium">Image URL</label>
              <input 
                type="url" 
                name="image" 
                required
                value={formData.image} 
                onChange={handleChange}
                placeholder="https://images.unsplash.com/..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-400 font-medium">Amenities (Comma separated)</label>
              <input 
                type="text" 
                name="amenities" 
                value={formData.amenities} 
                onChange={handleChange}
                placeholder="4K Cameras, RGB Lighting, Acoustic Treatment, High-speed Wi-Fi"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-400 font-medium">Detailed Overview</label>
              <textarea 
                name="description" 
                rows={4}
                required
                value={formData.description} 
                onChange={handleChange}
                placeholder="Describe your studio lighting setup, acoustics, equipment inclusions..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition shadow-lg shadow-cyan-500/20"
            >
              {loading ? 'Publishing Studio...' : 'Publish Studio Listing'}
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </main>
  );
}