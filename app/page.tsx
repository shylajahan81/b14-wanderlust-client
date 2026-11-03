import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedStudios from './components/FeaturedStudios';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col justify-between bg-[#0B0F19]">
      <div>
        <Navbar />
        <Hero />
        <FeaturedStudios />
      </div>
      <Footer />
    </main>
  );
}