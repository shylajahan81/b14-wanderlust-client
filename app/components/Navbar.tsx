'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { auth } from '../lib/firebase';

export default function Navbar() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      console.log('NAVBAR CURRENT USER:', currentUser);
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);

    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = '#0B0F19';
      document.body.style.color = '#ffffff';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#ffffff';
      document.body.style.color = '#000000';
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);

    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = '#0B0F19';
      document.body.style.color = '#ffffff';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#ffffff';
      document.body.style.color = '#000000';
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setIsOpen(false);
      router.push('/login');
      router.refresh();
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const renderAuthButtons = (mobile = false) => {
    if (authLoading) {
      return <div className="h-10 w-24 rounded-xl bg-gray-200/40 animate-pulse" />;
    }

    if (user) {
      return (
        <div className={mobile ? 'flex flex-col gap-2' : 'flex items-center gap-3'}>
          <span
            className={`text-sm font-medium truncate max-w-[160px] ${
              theme === 'dark' ? 'text-cyan-300' : 'text-gray-700'
            }`}
          >
            {user.displayName || user.email}
          </span>
          <button
            type="button"
            onClick={handleLogout}
            className={`${
              mobile ? 'w-full' : ''
            } px-4 py-2.5 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition-all`}
          >
            Logout
          </button>
        </div>
      );
    }

    return (
      <div className={mobile ? 'flex flex-col gap-2' : 'flex items-center gap-4'}>
        <Link
          href="/login"
          className={`${
            mobile ? 'w-full text-center' : ''
          } px-5 py-2.5 rounded-xl border transition-all ${
            theme === 'dark'
              ? 'border-cyan-500/30 text-slate-200 hover:bg-cyan-500/10'
              : 'border-gray-300 text-gray-800 hover:bg-gray-100'
          }`}
        >
          Login
        </Link>
        <Link
          href="/register"
          className={`${
            mobile ? 'w-full text-center' : ''
          } px-5 py-2.5 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition-all`}
        >
          Register
        </Link>
      </div>
    );
  };

  return (
    <nav
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        theme === 'dark'
          ? 'bg-[#0B0F19]/90 border-b border-cyan-900/20 text-white'
          : 'bg-white/90 border-b border-gray-200 text-black'
      } backdrop-blur-md`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-black font-bold text-xl">
            S
          </div>
          <span className={`text-xl font-black tracking-tight ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
            StudioSpace
          </span>
        </Link>

        {/* Navigation Links */}
        <div
          className={`hidden md:flex items-center gap-8 text-sm font-medium ${
            theme === 'dark' ? 'text-slate-300' : 'text-gray-700'
          }`}
        >
          <Link href="/" className="hover:text-cyan-400 transition-colors">Home</Link>
          <Link href="/studios" className="hover:text-cyan-400 transition-colors">Studios</Link>
          <Link href="/my-bookings" className="hover:text-cyan-400 transition-colors">My Bookings</Link>
          <Link href="/workflow" className="hover:text-cyan-400 transition-colors">Workflow</Link>
          <Link href="/about" className="hover:text-cyan-400 transition-colors">About Us</Link>
        </div>

        {/* Auth Buttons & Theme Toggle */}
        <div className="hidden md:flex items-center gap-4">
          {renderAuthButtons(false)}

          <button
            type="button"
            onClick={toggleTheme}
            className={`px-3 py-2.5 rounded-xl border transition-all flex items-center gap-2 font-medium ${
              theme === 'dark'
                ? 'border-gray-600 bg-gray-800 text-white hover:bg-gray-700'
                : 'border-gray-300 bg-gray-100 text-black hover:bg-gray-200'
            }`}
          >
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden p-2 ${theme === 'dark' ? 'text-slate-200' : 'text-gray-800'}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu dropdown */}
      {isOpen && (
        <div
          className={`md:hidden border-b px-4 pt-2 pb-6 space-y-2 ${
            theme === 'dark'
              ? 'bg-[#0B0F19] border-cyan-900/20 text-slate-300'
              : 'bg-white border-gray-200 text-gray-800'
          }`}
        >
          <Link href="/" className="block py-2 hover:text-cyan-400">Home</Link>
          <Link href="/studios" className="block py-2 hover:text-cyan-400">Studios</Link>
          <Link href="/my-bookings" className="block py-2 hover:text-cyan-400">My Bookings</Link>
          <Link href="/workflow" className="block py-2 hover:text-cyan-400">Workflow</Link>
          <Link href="/about" className="block py-2 hover:text-cyan-400">About Us</Link>

          <div className="pt-4 flex flex-col gap-2">
            {renderAuthButtons(true)}

            <button
              type="button"
              onClick={toggleTheme}
              className={`w-full py-2.5 rounded-xl border font-medium ${
                theme === 'dark'
                  ? 'border-gray-600 bg-gray-800 text-white'
                  : 'border-gray-300 bg-gray-100 text-black'
              }`}
            >
              {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}