import { useEffect, useRef } from 'react';
import { ArrowRight, Star, ChevronDown } from 'lucide-react';

const stats = [
  { value: '12+', label: 'Tahun Pengalaman' },
  { value: '50K+', label: 'Pelanggan Puas' },
  { value: '8', label: 'Barber Ahli' },
];

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.30}px)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden flex">
      {/* ── Background image with parallax ── */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          ref={bgRef}
          className="absolute inset-0 scale-110"
          style={{
            backgroundImage:
              'url(https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=1920)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      </div>

      {/* ── Left solid dark panel (split screen effect) ── */}
      <div className="absolute inset-y-0 left-0 w-full lg:w-[58%] bg-[#050505]" />

      {/* ── Left-to-photo gradient blend ── */}
      <div className="absolute inset-y-0 left-[56%] w-[18%] bg-gradient-to-r from-[#050505] to-transparent hidden lg:block" />

      {/* ── Top/bottom atmospheric overlays on photo side ── */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/60 lg:hidden" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#050505] to-transparent" />

      {/* ── Amber vertical accent line ── */}
      <div className="absolute left-0 top-0 w-[3px] h-full bg-gradient-to-b from-transparent via-amber-500 to-transparent hidden lg:block z-10" />

      {/* ── Right-side stats panel ── */}
      <div className="absolute bottom-20 right-6 lg:right-12 z-20 hidden lg:flex flex-col items-end gap-6">
        {stats.map((stat, i) => (
          <div key={stat.label} className="text-right hero-line" style={{ animationDelay: `${0.9 + i * 0.15}s` }}>
            <div className="text-gradient font-black" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}>
              {stat.value}
            </div>
            <div className="text-zinc-500 text-[9px] tracking-[0.3em] uppercase mt-0.5">{stat.label}</div>
          </div>
        ))}
        <div className="h-16 w-px bg-gradient-to-b from-zinc-600 to-transparent" />
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 w-full flex items-center">
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-36 lg:py-44">
          <div className="max-w-2xl lg:max-w-[54%]">

            {/* Badge */}
            <div className="hero-line hero-line-1 flex items-center gap-3 mb-9">
              <span className="relative flex h-2 w-2 shrink-0">
                <span
                  className="absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"
                  style={{ animation: 'ping-soft 2.2s cubic-bezier(0,0,0.2,1) infinite' }}
                />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
              </span>
              <span className="text-amber-500 text-[10px] sm:text-xs font-bold tracking-[0.4em] uppercase">
                Pengalaman Barber Premium — Jakarta
              </span>
            </div>

            {/* Heading */}
            <h1 className="font-black tracking-tight leading-[1.0] mb-9">
              <span
                className="hero-line hero-line-1 block text-white"
                style={{ fontSize: 'clamp(3.2rem, 8.5vw, 6.5rem)' }}
              >
                Seni
              </span>
              <span
                className="hero-line hero-line-2 block text-gradient"
                style={{ fontSize: 'clamp(3.2rem, 8.5vw, 6.5rem)' }}
              >
                Cukur Presisi
              </span>
              <span
                className="hero-line hero-line-3 block text-white"
                style={{ fontSize: 'clamp(3.2rem, 8.5vw, 6.5rem)' }}
              >
                Terbaik
              </span>
            </h1>

            {/* Description */}
            <p className="hero-line hero-sub text-zinc-400 text-base sm:text-lg leading-relaxed mb-10 max-w-lg">
              Di mana keahlian klasik bertemu gaya modern. Setiap potongan
              adalah sebuah mahakarya — disesuaikan untukmu, dikerjakan
              dengan presisi, diselesaikan dengan keunggulan.
            </p>

            {/* CTAs */}
            <div className="hero-line hero-cta flex flex-col sm:flex-row gap-4 mb-14">
              <a
                href="#booking"
                className="btn-shimmer group inline-flex items-center justify-center gap-3 px-8 py-4 bg-amber-500 text-zinc-950 font-black text-sm tracking-widest uppercase hover:bg-amber-400 hover:shadow-[0_12px_40px_rgba(245,158,11,0.45)] transition-all duration-300"
              >
                Pesan Sesi Anda
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-2 transition-transform duration-300"
                />
              </a>
              <a
                href="#services"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 border border-zinc-700 text-white font-bold text-sm tracking-widest uppercase hover:border-amber-500 hover:text-amber-400 hover:bg-amber-500/5 transition-all duration-300"
              >
                Lihat Layanan
              </a>
            </div>

            {/* Social proof */}
            <div className="hero-line hero-social flex flex-col sm:flex-row sm:items-center gap-5 pt-7 border-t border-zinc-800/60">
              <div className="flex -space-x-2.5">
                {[
                  'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=60',
                  'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=60',
                  'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=60',
                  'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=60',
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="klien"
                    className="w-10 h-10 rounded-full border-2 border-[#050505] object-cover"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={12} className="fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <p className="text-zinc-500 text-xs sm:text-sm">
                  <span className="text-white font-bold">4.9/5</span>
                  {' '}dari lebih dari{' '}
                  <span className="text-white font-bold">2.400+</span> ulasan
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile stats */}
      <div className="absolute bottom-24 left-6 right-6 flex justify-between lg:hidden z-10">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-gradient font-black text-2xl">{stat.value}</div>
            <div className="text-zinc-600 text-[9px] tracking-widest uppercase mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 z-10">
        <span className="text-zinc-600 text-[9px] tracking-[0.35em] uppercase">Gulir</span>
        <div className="scroll-indicator-line" />
        <ChevronDown size={11} className="text-zinc-700 -mt-1" />
      </div>
    </section>
  );
}
