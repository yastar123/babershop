import { ArrowRight, Star, ChevronDown } from 'lucide-react';

const stats = [
  { value: '12+', label: 'Tahun Pengalaman' },
  { value: '50K+', label: 'Pelanggan Puas' },
  { value: '8', label: 'Barber Profesional' },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      />
      {/* Layered overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/90 to-zinc-950/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/40" />

      {/* Decorative amber accent line */}
      <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-transparent via-amber-500/60 to-transparent hidden lg:block" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 py-32 lg:py-40">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="hero-line hero-line-1 flex items-center gap-3 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75" style={{ animation: 'ping-soft 2s cubic-bezier(0,0,0.2,1) infinite' }} />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
            </span>
            <span className="text-amber-500 text-xs font-bold tracking-[0.35em] uppercase">
              Pengalaman Barber Premium — Jakarta
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-black tracking-tight leading-[1.02] mb-8">
            <span className="hero-line hero-line-1 block text-white" style={{ fontSize: 'clamp(3.5rem, 9vw, 6.5rem)' }}>
              Seni
            </span>
            <span className="hero-line hero-line-2 block text-gradient" style={{ fontSize: 'clamp(3.5rem, 9vw, 6.5rem)' }}>
              Cukur Presisi
            </span>
            <span className="hero-line hero-line-3 block text-white" style={{ fontSize: 'clamp(3.5rem, 9vw, 6.5rem)' }}>
              Terbaik
            </span>
          </h1>

          {/* Description */}
          <p className="hero-line hero-sub text-zinc-300 text-base sm:text-lg leading-relaxed mb-10 max-w-xl">
            Di mana keahlian klasik bertemu gaya modern. Setiap potongan adalah
            sebuah mahakarya — disesuaikan untukmu, dikerjakan dengan presisi,
            diselesaikan dengan keunggulan.
          </p>

          {/* CTAs */}
          <div className="hero-line hero-cta flex flex-col sm:flex-row gap-4 mb-14">
            <a
              href="#booking"
              className="btn-shimmer group inline-flex items-center justify-center gap-3 px-8 py-4 bg-amber-500 text-zinc-950 font-black text-sm tracking-widest uppercase hover:bg-amber-400 hover:shadow-[0_8px_32px_rgba(245,158,11,0.4)] transition-all duration-400"
            >
              Pesan Sesi Anda
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1.5 transition-transform duration-300"
              />
            </a>
            <a
              href="#services"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 border border-zinc-600 text-white font-bold text-sm tracking-widest uppercase hover:border-amber-500 hover:text-amber-500 hover:bg-amber-500/5 transition-all duration-300"
            >
              Lihat Layanan Kami
            </a>
          </div>

          {/* Social proof */}
          <div className="hero-line hero-social flex flex-col sm:flex-row sm:items-center gap-5 pt-7 border-t border-zinc-800/80">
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
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-zinc-950 object-cover"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 mb-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={13} className="fill-amber-500 text-amber-500" />
                ))}
              </div>
              <p className="text-zinc-400 text-xs sm:text-sm">
                <span className="text-white font-bold">4.9/5</span>
                {' '}dari lebih dari{' '}
                <span className="text-white font-bold">2.400+</span>
                {' '}pelanggan puas
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right-side stats — desktop */}
      <div className="absolute bottom-16 right-8 lg:right-12 hidden lg:flex flex-col items-end gap-7">
        {stats.map((stat, i) => (
          <div key={stat.label} className="text-right hero-line" style={{ animationDelay: `${0.9 + i * 0.15}s` }}>
            <div className="text-gradient font-black" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>
              {stat.value}
            </div>
            <div className="text-zinc-500 text-[10px] tracking-widest uppercase mt-0.5">
              {stat.label}
            </div>
          </div>
        ))}
        <div className="h-20 w-px bg-gradient-to-b from-zinc-600 to-transparent" />
      </div>

      {/* Mobile stats row */}
      <div className="absolute bottom-24 left-6 right-6 flex justify-between lg:hidden">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-gradient font-black text-2xl">{stat.value}</div>
            <div className="text-zinc-600 text-[9px] tracking-widest uppercase mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2">
        <span className="text-zinc-600 text-[9px] tracking-[0.3em] uppercase">Gulir</span>
        <div className="scroll-indicator-line" />
        <ChevronDown size={12} className="text-zinc-600 -mt-1" />
      </div>
    </section>
  );
}
