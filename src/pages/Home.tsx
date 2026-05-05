import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Portfolio } from '../components/sections/Portfolio';

export default function Home() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <div className="max-w-7xl mx-auto px-6">
          <hr className="border-gray-100" />
        </div>
        <About />
        <div className="max-w-7xl mx-auto px-6">
          <hr className="border-gray-100" />
        </div>
        <Portfolio />
      </main>
      <Footer />
    </div>
  );
}