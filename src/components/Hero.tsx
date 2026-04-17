import { useEffect, useRef } from 'react';
import { ArrowRight, Star, ChevronDown } from 'lucide-react';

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
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.28}px)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden flex">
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

      {/* ── DESKTOP (lg): Solid left panel ── */}
      <div className="absolute inset-y-0 left-0 w-[58%] bg-[#050505] hidden lg:block" />
      {/* ── DESKTOP: gradient blend at edge ── */}
      <div className="absolute inset-y-0 left-[55%] w-[15%] bg-gradient-to-r from-[#050505] to-transparent hidden lg:block" />

      {/* ── MOBILE / TABLET: gradient overlays ── */}
      {/* Strong left-to-right: dark left side so text is readable */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-[#050505]/20 lg:hidden" />
      {/* Top vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/60 via-transparent to-transparent lg:hidden" />

      {/* ── Both: bottom fade ── */}
      <div className="absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-[#050505] to-transparent" />

      {/* ── Amber vertical accent — desktop only ── */}
      <div className="absolute left-0 top-0 w-[3px] h-full bg-gradient-to-b from-transparent via-amber-500 to-transparent hidden lg:block z-10" />

      {/* ── Desktop right-side stats ── */}
      <div className="absolute bottom-20 right-10 xl:right-14 z-20 hidden lg:flex flex-col items-end gap-5">
        {stats.map((stat, i) => (
          <div key={stat.label} className="text-right hero-line" style={{ animationDelay: `${0.9 + i * 0.15}s` }}>
            <div className="text-gradient font-black" style={{ fontSize: 'clamp(1.5rem, 2.4vw, 2rem)' }}>
              {stat.value}
            </div>
            <div className="text-zinc-500 text-[9px] tracking-[0.3em] uppercase mt-0.5">{stat.label}</div>
          </div>
        ))}
        <div className="h-14 w-px bg-gradient-to-b from-zinc-600 to-transparent" />
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 w-full flex items-center">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-28 sm:py-32 lg:py-44">
          {/* On desktop, constrain to left 54%; on mobile, full width */}
          <div className="w-full max-w-xl sm:max-w-2xl lg:max-w-[54%]">

            {/* Badge */}
            <div className="hero-line hero-line-1 flex items-center gap-2.5 mb-7 sm:mb-9">
              <span className="relative flex h-2 w-2 shrink-0">
                <span
                  className="absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"
                  style={{ animation: 'ping-soft 2.2s cubic-bezier(0,0,0.2,1) infinite' }}
                />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
              </span>
              <span className="text-amber-500 text-[10px] font-bold tracking-[0.35em] uppercase">
                Barber Premium — Jakarta
              </span>
            </div>

            {/* Heading — smaller clamp minimum for tiny phones */}
            <h1 className="font-black tracking-tight leading-[1.0] mb-7 sm:mb-9">
              <span
                className="hero-line hero-line-1 block text-white"
                style={{ fontSize: 'clamp(2.6rem, 8.5vw, 6.5rem)' }}
              >
                Seni
              </span>
              <span
                className="hero-line hero-line-2 block text-gradient"
                style={{ fontSize: 'clamp(2.6rem, 8.5vw, 6.5rem)' }}
              >
                Cukur Presisi
              </span>
              <span
                className="hero-line hero-line-3 block text-white"
                style={{ fontSize: 'clamp(2.6rem, 8.5vw, 6.5rem)' }}
              >
                Terbaik
              </span>
            </h1>

            {/* Description */}
            <p className="hero-line hero-sub text-zinc-400 text-sm sm:text-base lg:text-lg leading-relaxed mb-8 sm:mb-10 max-w-lg">
              Di mana keahlian klasik bertemu gaya modern. Setiap potongan
              adalah sebuah mahakarya — disesuaikan untukmu, dikerjakan
              dengan presisi, diselesaikan dengan keunggulan.
            </p>

            {/* CTAs */}
            <div className="hero-line hero-cta flex flex-col xs:flex-row gap-3 sm:gap-4 mb-10 sm:mb-14">
              <a
                href="#booking"
                className="btn-shimmer group inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 bg-amber-500 text-zinc-950 font-black text-xs sm:text-sm tracking-widest uppercase hover:bg-amber-400 hover:shadow-[0_12px_40px_rgba(245,158,11,0.45)] transition-all duration-300"
              >
                Pesan Sesi Anda
                <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-300" />
              </a>
              <a
                href="#services"
                className="group inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 border border-zinc-600 text-white font-bold text-xs sm:text-sm tracking-widest uppercase hover:border-amber-500 hover:text-amber-400 hover:bg-amber-500/5 transition-all duration-300"
              >
                Lihat Layanan
              </a>
            </div>

            {/* Social proof */}
            <div className="hero-line hero-social flex flex-col sm:flex-row sm:items-center gap-4 pt-6 border-t border-zinc-800/60">
              <div className="flex -space-x-2.5 shrink-0">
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
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-[#050505] object-cover"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={11} className="fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <p className="text-zinc-500 text-xs">
                  <span className="text-white font-bold">4.9/5</span>{' '}
                  dari{' '}
                  <span className="text-white font-bold">2.400+</span> ulasan
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Mobile/tablet stats row ── */}
      <div className="absolute bottom-20 sm:bottom-24 left-5 right-5 flex justify-between lg:hidden z-10">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-gradient font-black text-xl sm:text-2xl">{stat.value}</div>
            <div className="text-zinc-600 text-[9px] tracking-widest uppercase mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* ── Scroll indicator ── */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 z-10">
        <span className="text-zinc-600 text-[9px] tracking-[0.35em] uppercase">Gulir</span>
        <div className="scroll-indicator-line" />
        <ChevronDown size={11} className="text-zinc-700 -mt-1" />
      </div>
    </section>
  );
}
