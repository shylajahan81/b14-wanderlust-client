import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#0B0F19] border-t border-slate-900 text-slate-400 pt-16 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-900">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center">
              <span className="text-lg font-black text-slate-950">E</span>
            </div>
            <span className="text-xl font-extrabold tracking-tight text-white">Engi<span className="text-cyan-400">Hub</span></span>
          </div>
          <p className="text-xs text-slate-400">Connecting engineers and hardware developers with world-class prototyping facilities.</p>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/" className="hover:text-white transition">Home</Link></li>
            <li><Link href="/studios" className="hover:text-white transition">Explore Labs</Link></li>
            <li><Link href="/workflow" className="hover:text-white transition">How It Works</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Categories</h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/studios" className="hover:text-white transition">Hardware Labs</Link></li>
            <li><Link href="/studios" className="hover:text-white transition">R&D Workshops</Link></li>
            <li><Link href="/studios" className="hover:text-white transition">Robotics Floors</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Newsletter</h4>
          <div className="flex gap-2">
            <input type="email" placeholder="Your email" className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white w-full focus:outline-none focus:border-cyan-500" />
            <button className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-semibold rounded-xl">Join</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>&copy; 2026 EngiHub. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href="https://x.com" target="_blank" rel="noreferrer" className="hover:text-white transition">X (Twitter)</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-white transition">Instagram</a>
        </div>
      </div>
    </footer>
  );
}


