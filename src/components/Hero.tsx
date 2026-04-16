import { ArrowRight, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage:
            'url(https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/88 to-zinc-950/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/10 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-7">
            <div className="h-px w-12 bg-amber-500" />
            <span className="text-amber-500 text-xs font-bold tracking-[0.3em] uppercase">
              Pengalaman Barber Premium
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-[1.05] tracking-tight mb-7">
            Seni
            <br />
            <span className="text-amber-500">Cukur Presisi</span>
            <br />
            Terbaik
          </h1>

          <p className="text-zinc-300 text-lg leading-relaxed mb-10 max-w-lg">
            Di mana keahlian klasik bertemu gaya modern. Setiap potongan adalah
            sebuah mahakarya — disesuaikan untukmu, dikerjakan dengan presisi,
            dan diselesaikan dengan keunggulan.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href="#booking"
              className="group flex items-center justify-center gap-3 px-8 py-4 bg-amber-500 text-zinc-950 font-bold text-sm tracking-widest uppercase hover:bg-amber-400 hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-300"
            >
              Pesan Sesi Anda
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </a>
            <a
              href="#services"
              className="flex items-center justify-center gap-3 px-8 py-4 border border-zinc-600 text-white font-bold text-sm tracking-widest uppercase hover:border-amber-500 hover:text-amber-500 hover:bg-amber-500/5 transition-all duration-300"
            >
              Lihat Layanan
            </a>
          </div>

          <div className="flex items-center gap-6 pt-6 border-t border-zinc-800/80">
            <div className="flex -space-x-2">
              {[
                'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=60',
                'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=60',
                'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=60',
              ].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt="klien"
                  className="w-10 h-10 rounded-full border-2 border-zinc-950 object-cover"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 mb-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={13}
                    className="fill-amber-500 text-amber-500"
                  />
                ))}
              </div>
              <p className="text-zinc-400 text-xs">
                <span className="text-white font-semibold">4.9/5</span> dari
                lebih dari 2.400+ pelanggan
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 right-12 hidden lg:flex flex-col items-center gap-6">
        <div className="flex flex-col gap-5">
          {[
            { value: '12+', label: 'Tahun Pengalaman' },
            { value: '50K+', label: 'Pelanggan Puas' },
            { value: '8', label: 'Barber Profesional' },
          ].map((stat) => (
            <div key={stat.label} className="text-right group">
              <div className="text-3xl font-black text-amber-500 group-hover:scale-110 transition-transform duration-300 origin-right">
                {stat.value}
              </div>
              <div className="text-zinc-500 text-xs tracking-widest uppercase mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
        <div className="h-20 w-px bg-gradient-to-b from-zinc-600 to-transparent" />
      </div>
    </section>
  );
}
