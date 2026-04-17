import { useEffect, useState } from 'react';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeStrip from './components/MarqueeStrip';
import Services from './components/Services';
import About from './components/About';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Booking from './components/Booking';
import Footer from './components/Footer';
import { useScrollReveal } from './hooks/useScrollReveal';

function App() {
  const [progress, setProgress] = useState(0);
  useScrollReveal();

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="bg-[#050505] text-white overflow-x-hidden">
      {/* Scroll progress */}
      <div
        className="fixed top-0 left-0 z-[9999] h-[2px] bg-amber-500"
        style={{ width: `${progress}%`, transition: 'width 80ms linear' }}
      />

      {/* Custom cursor */}
      <Cursor />

      <Navbar />
      <Hero />
      <MarqueeStrip />
      <Services />
      <About />
      <Gallery />
      <Testimonials />
      <Booking />
      <Footer />
    </div>
  );
}

export default App;
