import { useEffect, useRef } from 'react';
import { ArrowRight, Star } from 'lucide-react';

const stats = [
  { value: '12+', label: 'Tahun Pengalaman' },
  { value: '50K+', label: 'Pelanggan Puas' },
  { value: '8',   label: 'Barber Ahli' },
];

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.25}px)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050505]">
      {/* ── Background image + parallax ── */}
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

      {/* ── DESKTOP: solid left panel + blend ── */}
      <div className="absolute inset-y-0 left-0 w-[58%] bg-[#050505] hidden lg:block" />
      <div className="absolute inset-y-0 left-[55%] w-[14%] bg-gradient-to-r from-[#050505] to-transparent hidden lg:block" />

      {/* ── MOBILE/TABLET: gradient so photo shows but text readable ── */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/85 to-[#050505]/30 lg:hidden" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/50 via-transparent to-transparent lg:hidden" />

      {/* ── Bottom fade — all screens ── */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#050505] to-transparent" />

      {/* ── Desktop amber accent line ── */}
      <div className="absolute left-0 top-0 w-[3px] h-full bg-gradient-to-b from-transparent via-amber-500 to-transparent hidden lg:block z-10" />

      {/* ── Desktop right stats ── */}
      <div className="absolute bottom-16 right-10 xl:right-16 z-20 hidden lg:flex flex-col items-end gap-5">
        {stats.map((stat, i) => (
          <div key={stat.label} className="text-right hero-line" style={{ animationDelay: `${0.9 + i * 0.15}s` }}>
            <div className="text-gradient font-black leading-none" style={{ fontSize: 'clamp(1.4rem, 2.2vw, 2rem)' }}>
              {stat.value}
            </div>
            <div className="text-zinc-600 text-[9px] tracking-[0.3em] uppercase mt-1">{stat.label}</div>
          </div>
        ))}
        <div className="h-12 w-px bg-gradient-to-b from-zinc-600 to-transparent mt-1" />
      </div>

      {/* ── Main content — vertically centered with padding ── */}
      <div className="relative z-10 min-h-screen flex flex-col justify-center">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-24 pb-24 sm:pt-28 sm:pb-28 lg:pt-32 lg:pb-32">
          <div className="w-full max-w-lg sm:max-w-xl lg:max-w-[52%]">

            {/* Badge */}
            <div className="hero-line hero-line-1 flex items-center gap-2.5 mb-5 sm:mb-6">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75" style={{ animation: 'ping-soft 2.2s cubic-bezier(0,0,0.2,1) infinite' }} />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
              </span>
              <span className="text-amber-500 text-[10px] font-bold tracking-[0.35em] uppercase">
                Barber Premium — Jakarta
              </span>
            </div>

            {/* Heading — compact clamp so 3 lines fit in viewport */}
            <h1 className="font-black tracking-tight leading-none mb-5 sm:mb-6">
              <span
                className="hero-line hero-line-1 block text-white"
                style={{ fontSize: 'clamp(2.2rem, 6vw, 4.5rem)' }}
              >
                Seni
              </span>
              <span
                className="hero-line hero-line-2 block text-gradient"
                style={{ fontSize: 'clamp(2.2rem, 6vw, 4.5rem)' }}
              >
                Cukur Presisi
              </span>
              <span
                className="hero-line hero-line-3 block text-white"
                style={{ fontSize: 'clamp(2.2rem, 6vw, 4.5rem)' }}
              >
                Terbaik
              </span>
            </h1>

            {/* Description */}
            <p className="hero-line hero-sub text-zinc-400 text-sm sm:text-base leading-relaxed mb-6 sm:mb-7">
              Di mana keahlian klasik bertemu gaya modern. Setiap potongan adalah
              sebuah mahakarya — disesuaikan untukmu, dikerjakan dengan presisi,
              diselesaikan dengan keunggulan.
            </p>

            {/* CTA buttons */}
            <div className="hero-line hero-cta flex flex-col sm:flex-row gap-3 mb-6 sm:mb-8">
              <a
                href="#booking"
                className="btn-shimmer group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-amber-500 text-zinc-950 font-black text-xs sm:text-sm tracking-widest uppercase hover:bg-amber-400 hover:shadow-[0_12px_40px_rgba(245,158,11,0.45)] transition-all duration-300"
              >
                Pesan Sesi Anda
                <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-300" />
              </a>
              <a
                href="#services"
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 border border-zinc-600 text-white font-bold text-xs sm:text-sm tracking-widest uppercase hover:border-amber-500 hover:text-amber-400 hover:bg-amber-500/5 transition-all duration-300"
              >
                Lihat Layanan
              </a>
            </div>

            {/* Social proof */}
            <div className="hero-line hero-social flex flex-row items-center gap-3 sm:gap-4 pt-5 border-t border-zinc-800/50">
              <div className="flex -space-x-2 shrink-0">
                {[
                  'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=60',
                  'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=60',
                  'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=60',
                  'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=60',
                ].map((src, i) => (
                  <img key={i} src={src} alt="klien" className="w-9 h-9 rounded-full border-2 border-[#050505] object-cover" />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5 mb-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={10} className="fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <p className="text-zinc-500 text-xs">
                  <span className="text-white font-bold">4.9/5</span> dari <span className="text-white font-bold">2.400+</span> ulasan
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Mobile stats row — above bottom fade, not overlapping anything ── */}
      <div className="absolute bottom-10 left-5 right-5 flex justify-between lg:hidden z-10">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-gradient font-black text-xl sm:text-2xl">{stat.value}</div>
            <div className="text-zinc-600 text-[8px] sm:text-[9px] tracking-widest uppercase mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* ── Scroll indicator — desktop only to avoid overlap with stats ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 z-10">
        <span className="text-zinc-700 text-[8px] tracking-[0.35em] uppercase">Gulir</span>
        <div className="scroll-indicator-line" />
      </div>
    </section>
  );
}
