import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function AboutPage() {
  return (
    <main className="bg-[#0B0F19] min-h-screen flex flex-col justify-between text-slate-100">
      <div>
        <Navbar />
        
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
          <div className="space-y-3 text-center max-w-3xl mx-auto">
            <span className="text-cyan-400 text-xs font-semibold uppercase tracking-widest">About EngiHub</span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">Empowering Hardware R&D & Engineering Innovation</h1>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">EngiHub is the premier marketplace connecting elite hardware innovators, robotics researchers, and academic engineers with professional, fully-equipped R&D laboratories worldwide.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
            <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-2xl space-y-3 hover:border-cyan-500/50 transition">
              <h3 className="text-xl font-semibold text-white">Our Mission</h3>
              <p className="text-slate-400 text-sm leading-relaxed">To democratize access to advanced prototyping machinery, cleanrooms, and high-performance electronics testbenches for all creators.</p>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-2xl space-y-3 hover:border-cyan-500/50 transition">
              <h3 className="text-xl font-semibold text-white">Verified Workspaces</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Every laboratory listed on EngiHub undergoes strict safety and equipment calibration audits to ensure top-tier experimental results.</p>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-2xl space-y-3 hover:border-cyan-500/50 transition">
              <h3 className="text-xl font-semibold text-white">Global Network</h3>
              <p className="text-slate-400 text-sm leading-relaxed">From Silicon Tech Districts to Global Science Parks, find and book specialized engineering infrastructure seamlessly.</p>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}