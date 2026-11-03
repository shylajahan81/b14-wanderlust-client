'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [photoURL, setPhotoURL] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const router = useRouter();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    
  
    if (password.length < 6) {
      setError('');
      return;
    }
    if (!/[A-Z]/.test(password)) {
      setError(' (Uppercase)');
      return;
    }
    if (!/[a-z]/.test(password)) {
      setError('(Lowercase)');
      return;
    }

    if (!name || !email || !password) {
      setError('');
      return;
    }

    
    router.push('/login');
  };

  const handleGoogleSelect = (selectedEmail: string) => {
    setShowGoogleModal(false);
    
    router.push('/');
  };

  return (
    <main className="bg-[#0B0F19] min-h-screen flex flex-col justify-between text-slate-100 relative">
      <div>
        <Navbar />
        <div className="max-w-md mx-auto px-4 py-12">
          <div className="bg-slate-900/80 border border-slate-800 p-8 rounded-2xl shadow-xl space-y-6">
            <div className="text-center space-y-2">
              <span className="text-cyan-400 text-xs font-semibold uppercase tracking-widest">StudioSpace</span>
              <h1 className="text-2xl font-bold text-white">Create an Account</h1>
              <p className="text-slate-400 text-xs">Join the premier creative workspace platform</p>
            </div>

            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/40 text-red-400 text-xs rounded-xl">
                {error}
              </div>
            )}

            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-medium">Full Name</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-500" 
                  placeholder="John Doe"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-medium">Email Address</label>
                <input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-500" 
                  placeholder="name@example.com"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-medium">Photo URL</label>
                <input 
                  type="url" 
                  value={photoURL} 
                  onChange={(e) => setPhotoURL(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-500" 
                  placeholder="https://image.url/photo.jpg"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-medium">Password</label>
                <input 
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-500" 
                  placeholder="••••••••"
                />
              </div>

              <button type="submit" className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition shadow-lg shadow-cyan-500/20">
                Register
              </button>
            </form>

            <div className="flex items-center my-4">
              <div className="flex-grow border-t border-slate-800"></div>
              <span className="px-3 text-xs text-slate-500 uppercase tracking-widest">Or</span>
              <div className="flex-grow border-t border-slate-800"></div>
            </div>

            {/* Google Sign-Up Button */}
            <button 
              onClick={() => setShowGoogleModal(true)}
              type="button" 
              className="w-full py-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/50 text-slate-200 font-semibold text-sm transition flex items-center justify-center gap-3 shadow-md"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.8 7.4l3.7 2.9C6.4 7.2 9 5 12 5z"/>
                <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"/>
                <path fill="#FBBC05" d="M5.5 14.7c-.2-.7-.4-1.5-.4-2.7s.2-2 .4-2.7L1.8 6.4C.7 8.6 0 11.2 0 14s.7 5.4 1.8 7.6l3.7-2.9z"/>
                <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.6-2.2-6.5-5.2L1.8 16c1.9 3.8 5.7 7 10.2 7z"/>
              </svg>
              Continue with Google
            </button>

            <p className="text-center text-xs text-slate-400">
              Already have an account? <Link href="/login" className="text-cyan-400 font-semibold hover:underline">Sign In</Link>
            </p>
          </div>
        </div>
      </div>

      {/* Google Modal Popup */}
      {showGoogleModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-sm rounded-2xl p-6 space-y-6 shadow-2xl">
            <div className="text-center space-y-2">
              <h3 className="text-lg font-bold text-white">Sign up with Google</h3>
              <p className="text-xs text-slate-400">Choose an account to continue to StudioSpace</p>
            </div>

            <div className="space-y-2">
              <button 
                onClick={() => handleGoogleSelect("shyla.jahan@gmail.com")}
                className="w-full flex items-center gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500 transition text-left"
              >
                <div className="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-400 font-bold flex items-center justify-center text-xs">S</div>
                <div>
                  <p className="text-xs font-semibold text-white">Shyla Jahan</p>
                  <p className="text-[10px] text-slate-400">shyla.jahan@gmail.com</p>
                </div>
              </button>
            </div>

            <button 
              onClick={() => setShowGoogleModal(false)}
              className="w-full py-2.5 text-xs text-slate-400 hover:text-white transition font-medium"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}