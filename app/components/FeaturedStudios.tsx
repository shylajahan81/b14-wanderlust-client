import Link from 'next/link';

export default function FeaturedStudios() {
  const featuredList = [
    {
      id: "1",
      title: "Quantum Code & Hardware Lab",
      category: "Engineering Hub",
      price: 140,
      rating: 4.9,
      location: "Silicon Tech District",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "2",
      title: "Apex Innovation & Prototype Workspace",
      category: "R&D Workshop",
      price: 115,
      rating: 4.8,
      location: "Global Science Park",
      image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "3",
      title: "Nexus Circuit & Electronics Arena",
      category: "Hardware Lab",
      price: 150,
      rating: 4.95,
      location: "Tech Boulevard, Floor 4",
       image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
    },
    
    {
      id: "4",
      title: "Vertex Collaborative Tech Bay",
      category: "Engineering Studio",
      price: 125,
      rating: 4.7,
      location: "Innovation Hub North",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "5",
      title: "Pinnacle Robotics & Automation Floor",
      category: "Tech Workshop",
      price: 200,
      rating: 5.0,
      location: "Future Tech Sector",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "6",
      title: "Synthetix Design & Architecture Deck",
      category: "Creative Workspace",
      price: 130,
      rating: 4.85,
      location: "Downtown Design Center",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section className="bg-[#0B0F19] py-20 px-4 sm:px-6 lg:px-8 text-slate-100 border-t border-slate-900">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <span className="text-cyan-400 text-xs font-semibold uppercase tracking-widest">Featured Workspaces</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1 text-white">Explore Top-Rated Engineering Labs</h2>
          </div>
          <Link href="/studios" className="text-cyan-400 hover:text-cyan-300 text-sm font-semibold transition">
            View All Labs →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredList.map((studio) => (
            <div key={studio.id} className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition flex flex-col justify-between">
              <div>
                {/* Background Image Container */}
                <div 
                  className="h-48 w-full bg-cover bg-center bg-slate-800"
                  style={{ backgroundImage: `url(${studio.image})` }}
                ></div>
                <div className="p-6 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 font-medium">{studio.category}</span>
                    <span className="text-cyan-400 font-bold">${studio.price}/hr</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white">{studio.title}</h3>
                  <p className="text-slate-400 text-xs">⭐ {studio.rating} • {studio.location}</p>
                </div>
              </div>
              <div className="p-6 pt-0">
                <Link href={`/studios/${studio.id}`} className="block w-full py-2.5 rounded-xl bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-slate-200 text-center font-semibold text-xs transition">
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}