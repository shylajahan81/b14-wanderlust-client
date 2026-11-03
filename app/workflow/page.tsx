import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function WorkflowPage() {
  return (
    <main className="bg-[#0B0F19] min-h-screen flex flex-col justify-between text-slate-100">
      <div>
        <Navbar />
        
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
          <div className="space-y-3 text-center max-w-3xl mx-auto">
            <span className="text-cyan-400 text-xs font-semibold uppercase tracking-widest">Process Architecture</span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">How EngiHub R&D Marketplace Works</h1>
            <p className="text-slate-400 text-sm">Discover how engineers, researchers, and hardware innovators securely book and manage advanced laboratory workspaces.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10">
            <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-2xl space-y-4 hover:border-cyan-500/50 transition">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-lg">01</div>
              <h3 className="text-xl font-semibold text-white">Explore Verified Labs</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Browse through high-performance hardware labs, robotics floors, and cleanroom prototyping spaces equipped with industry-grade instruments.</p>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-2xl space-y-4 hover:border-cyan-500/50 transition">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-lg">02</div>
              <h3 className="text-xl font-semibold text-white">Select Slot & Duration</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Choose your required research schedule, hourly or half-day blocks, and specify your technical equipment requirements.</p>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-2xl space-y-4 hover:border-cyan-500/50 transition">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-lg">03</div>
              <h3 className="text-xl font-semibold text-white">Execute & Innovate</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Get instant confirmation, access secure lab facilities with verified safety protocols, and accelerate your hardware R&D.</p>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
