'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#0B0F19]/90 border-b border-cyan-900/20 backdrop-blur-xl text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <span className="text-xl font-black text-slate-950">E</span>
          </div>
          <span className="text-xl font-extrabold tracking-tight text-white">Engi<span className="text-cyan-400">Hub</span></span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
          <Link href="/studios" className="hover:text-cyan-400 transition">Explore Labs</Link>
          <Link href="/my-bookings" className="hover:text-cyan-400 transition">My Bookings</Link>
          <Link href="/workflow" className="hover:text-cyan-400 transition">How It Works</Link>
          <Link href="/about" className="hover:text-cyan-400 transition">About Us</Link>
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <Link href="/login" className="px-5 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white transition">
            Login
          </Link>
          <Link href="/register" className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/20 transition">
            Register
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-slate-300 hover:text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>

      </div>

      {isOpen && (
        <div className="md:hidden bg-[#0B0F19] border-b border-cyan-900/20 px-4 pt-2 pb-6 space-y-3">
          <Link href="/" className="block py-2 text-slate-300">Home</Link>
          <Link href="/studios" className="block py-2 text-slate-300">Explore Labs</Link>
          <Link href="/workflow" className="block py-2 text-slate-300">How It Works</Link>
          <Link href="/about" className="block py-2 text-slate-300">About Us</Link>
          <div className="pt-4 flex flex-col gap-2">
            <Link href="/login" className="w-full text-center py-2.5 rounded-xl border border-slate-800 text-slate-300">Login</Link>
            <Link href="/register" className="w-full text-center py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-semibold">Register</Link>
          </div>
        </div>
      )}
    </nav>
  );
}