import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0B0F19] py-28 px-4 sm:px-6 lg:px-8 text-slate-100">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1600&auto=format&fit=crop" 
          alt="Engineering Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19] via-[#0B0F19]/80 to-[#0B0F19]"></div>
      </div>

      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[650px] h-[320px] bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-indigo-500/10 blur-[150px] pointer-events-none rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-16 text-center">
        <div className="space-y-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            Advanced Hardware & R&D Spaces
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white">
            Secure Elite Engineering Labs for Your Tech Projects
          </h1>
          
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            A high-performance peer-to-peer marketplace connecting engineers, hardware developers, and innovators with professional prototyping labs.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-3">
            <Link href="/studios" className="px-8 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold shadow-lg shadow-cyan-500/25 transition">
              Explore Labs
            </Link>
            <Link href="/host" className="px-8 py-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 font-semibold transition">
              Host Your Lab
            </Link>
          </div>
        </div>

        {/* 4-Step Workflow Section */}
        <div className="pt-8 border-t border-slate-900">
          <div className="text-center space-y-2 mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">How Booking Works</h2>
            <p className="text-slate-400 text-xs sm:text-sm">Four seamless steps from circuit design to final prototype testing</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            <div className="bg-slate-900/40 border border-slate-800/80 p-6 rounded-2xl space-y-3">
              <span className="text-cyan-400 font-bold text-sm">01</span>
              <h3 className="text-base font-semibold text-white">Discover Labs</h3>
              <p className="text-slate-400 text-xs">Filter verified hardware benches and cleanrooms by equipment and location.</p>
            </div>
            <div className="bg-slate-900/40 border border-slate-800/80 p-6 rounded-2xl space-y-3">
              <span className="text-blue-400 font-bold text-sm">02</span>
              <h3 className="text-base font-semibold text-white">Select Hours</h3>
              <p className="text-slate-400 text-xs">Inspect live calendar schedules and pick exact hourly research slots.</p>
            </div>
            <div className="bg-slate-900/40 border border-slate-800/80 p-6 rounded-2xl space-y-3">
              <span className="text-indigo-400 font-bold text-sm">03</span>
              <h3 className="text-base font-semibold text-white">Book Instantly</h3>
              <p className="text-slate-400 text-xs">Lock in your testing session securely with automated double-booking checks.</p>
            </div>
            <div className="bg-slate-900/40 border border-slate-800/80 p-6 rounded-2xl space-y-3">
              <span className="text-cyan-400 font-bold text-sm">04</span>
              <h3 className="text-base font-semibold text-white">Build & Test</h3>
              <p className="text-slate-400 text-xs">Arrive on site with full access to calibrated oscilloscopes and soldering rigs.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}