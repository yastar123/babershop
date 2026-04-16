import { useState, useEffect } from 'react';
import { Scissors, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Layanan', href: '#services' },
  { label: 'Tentang Kami', href: '#about' },
  { label: 'Galeri', href: '#gallery' },
  { label: 'Testimoni', href: '#testimonials' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-zinc-950/95 backdrop-blur-md shadow-xl shadow-black/50 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 bg-amber-500 rounded-sm flex items-center justify-center group-hover:bg-amber-400 transition-colors duration-300">
            <Scissors size={18} className="text-zinc-950 rotate-45" />
          </div>
          <span className="text-xl font-bold tracking-wider uppercase text-white">
            Noble<span className="text-amber-500">Cut</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="relative text-sm font-semibold tracking-widest uppercase text-zinc-400 hover:text-amber-400 transition-colors duration-300 after:absolute after:bottom-[-4px] after:left-0 after:h-px after:w-0 hover:after:w-full after:bg-amber-500 after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#booking"
          className="hidden md:flex items-center gap-2 px-6 py-2.5 bg-amber-500 text-zinc-950 text-sm font-bold tracking-widest uppercase hover:bg-amber-400 hover:shadow-lg hover:shadow-amber-500/25 transition-all duration-300"
        >
          Pesan Sekarang
        </a>

        <button
          className="md:hidden text-zinc-300 p-1 hover:text-amber-400 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-zinc-900/98 backdrop-blur-md border-t border-zinc-800 px-6 py-5 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-semibold tracking-widest uppercase text-zinc-400 hover:text-amber-400 transition-colors py-1"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setMenuOpen(false)}
            className="mt-2 px-6 py-3 bg-amber-500 text-zinc-950 text-sm font-bold tracking-widest uppercase text-center hover:bg-amber-400 transition-colors"
          >
            Pesan Sekarang
          </a>
        </div>
      </div>
    </nav>
  );
}
