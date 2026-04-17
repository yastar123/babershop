import { useState, useEffect } from 'react';
import { Scissors, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Layanan',   href: '#services' },
  { label: 'Tentang',   href: '#about' },
  { label: 'Galeri',    href: '#gallery' },
  { label: 'Testimoni', href: '#testimonials' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#050505]/97 backdrop-blur-md shadow-[0_1px_0_0_rgba(245,158,11,0.12)] py-3'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
          <div className="w-8 h-8 bg-amber-500 flex items-center justify-center group-hover:bg-amber-400 transition-colors duration-300">
            <Scissors size={15} className="text-zinc-950 rotate-45" />
          </div>
          <span className="text-base sm:text-lg font-black tracking-wider uppercase text-white">
            Noble<span className="text-amber-500">Cut</span>
          </span>
        </a>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="relative text-[11px] font-bold tracking-[0.28em] uppercase text-zinc-500 hover:text-amber-400 transition-colors duration-300 after:absolute after:bottom-[-4px] after:left-0 after:h-[1.5px] after:w-0 hover:after:w-full after:bg-amber-500 after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href="#booking"
          className="hidden md:inline-flex items-center gap-2 px-4 lg:px-5 py-2.5 bg-amber-500 text-zinc-950 text-[11px] font-black tracking-[0.2em] uppercase hover:bg-amber-400 hover:shadow-[0_6px_20px_rgba(245,158,11,0.35)] transition-all duration-300 shrink-0"
        >
          Pesan Sekarang
        </a>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-zinc-400 p-1.5 hover:text-amber-400 transition-colors shrink-0"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile dropdown menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-[#050505]/99 backdrop-blur-md border-t border-zinc-900 px-5 py-5 flex flex-col gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-[11px] font-bold tracking-[0.3em] uppercase text-zinc-500 hover:text-amber-400 transition-colors py-2.5 border-b border-zinc-900/50 last:border-0"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setMenuOpen(false)}
            className="mt-3 px-6 py-3.5 bg-amber-500 text-zinc-950 text-[11px] font-black tracking-[0.2em] uppercase text-center hover:bg-amber-400 transition-colors"
          >
            Pesan Sekarang
          </a>
        </div>
      </div>
    </nav>
  );
}
