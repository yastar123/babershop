import { Award, Clock, Shield, Users } from 'lucide-react';

const perks = [
  {
    icon: Award,
    title: 'Barber Master',
    desc: 'Profesional bersertifikat dengan pengalaman 5+ tahun di industri.',
  },
  {
    icon: Shield,
    title: 'Produk Premium',
    desc: 'Hanya menggunakan produk grooming terbaik dari merek internasional.',
  },
  {
    icon: Clock,
    title: 'Tepat Waktu',
    desc: 'Tidak ada antrian panjang. Kami menghargai setiap menit waktumu.',
  },
  {
    icon: Users,
    title: 'Suite Privat',
    desc: 'Ruang privat eksklusif untuk pengalaman grooming yang personal.',
  },
];

export default function About() {
  return (
    <section id="about" className="overflow-hidden bg-[#050505]">
      <div className="grid grid-cols-1 lg:grid-cols-5">

        {/* ── Image side — full bleed ── */}
        <div
          className="lg:col-span-2 relative"
          style={{ minHeight: '320px', height: 'min(60vw, 520px)' }}
          data-reveal="left"
        >
          <div className="lg:hidden" style={{ height: 'min(60vw, 420px)', minHeight: '280px', position: 'relative' }}>
            <img
              src="https://images.pexels.com/photos/3998416/pexels-photo-3998416.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="Barber profesional NobleCut sedang bekerja"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            {/* Bottom fade for mobile */}
            <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#050505] to-transparent" />

            {/* 2012 badge — mobile */}
            <div className="absolute bottom-6 right-5 bg-amber-500 px-5 py-4 shadow-2xl shadow-amber-500/20 z-20">
              <div className="text-2xl font-black text-zinc-950 leading-none">2012</div>
              <div className="text-[9px] font-bold tracking-widest uppercase text-zinc-800 mt-1">
                Berdiri di Jakarta
              </div>
            </div>
          </div>

          {/* Desktop version — absolute fill */}
          <div className="hidden lg:block absolute inset-0">
            <img
              src="https://images.pexels.com/photos/3998416/pexels-photo-3998416.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="Barber profesional NobleCut sedang bekerja"
              className="w-full h-full object-cover object-top"
            />
            {/* Right-edge gradient blend */}
            <div className="absolute inset-y-0 right-0 w-2/5 bg-gradient-to-r from-transparent to-zinc-900" />

            {/* Desktop badges */}
            <div className="absolute bottom-10 right-12 bg-amber-500 px-6 py-5 shadow-2xl shadow-amber-500/20 z-20">
              <div className="text-4xl font-black text-zinc-950 leading-none">2012</div>
              <div className="text-[10px] font-bold tracking-widest uppercase text-zinc-800 mt-1">
                Berdiri di Jakarta
              </div>
            </div>

            <div className="absolute top-10 right-12 glass-card px-5 py-4 z-20">
              <div className="text-amber-500 font-black text-2xl leading-none">98%</div>
              <div className="text-zinc-400 text-[9px] tracking-widest uppercase mt-1">Kembali Lagi</div>
            </div>
          </div>
        </div>

        {/* ── Content side ── */}
        <div className="lg:col-span-3 bg-zinc-900 px-5 sm:px-10 lg:px-16 xl:px-20 py-12 sm:py-16 lg:py-28 relative">
          {/* Vertical line — desktop */}
          <div className="absolute left-0 top-0 h-full w-[2px] bg-gradient-to-b from-transparent via-amber-500/30 to-transparent hidden lg:block" />

          {/* Label */}
          <div className="flex items-center gap-3 mb-5 sm:mb-6" data-reveal data-delay="100">
            <div className="h-px w-10 bg-amber-500 shrink-0" />
            <span className="text-amber-500 text-xs font-bold tracking-[0.35em] uppercase">
              Kisah Kami
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-heading text-white mb-6 sm:mb-7" data-reveal data-delay="150">
            Lebih dari Sekedar Potong —{' '}
            <span className="text-gradient">Sebuah Ritual</span>
          </h2>

          <p className="text-zinc-400 leading-relaxed mb-4 sm:mb-5 text-sm sm:text-base" data-reveal data-delay="200">
            Berdiri sejak 2012, NobleCut lahir dari satu visi tunggal: membawa
            kembali seni barbering tradisional yang hilang ke era modern. Kami
            percaya setiap pria berhak mendapatkan tempat di mana ia bisa
            bersantai dan pergi dengan tampilan terbaiknya.
          </p>
          <p className="text-zinc-400 leading-relaxed mb-10 sm:mb-12 text-sm sm:text-base" data-reveal data-delay="250">
            Toko kami memadukan kehangatan kursi barber klasik dengan presisi
            teknik kontemporer. Dari jabat tangan pertama hingga momen cermin
            terakhir — semua yang kami lakukan penuh perhatian dan disengaja.
          </p>

          {/* Perks — 1 col on mobile, 2 col on sm+ */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" data-reveal data-delay="300">
            {perks.map((perk) => {
              const Icon = perk.icon;
              return (
                <div
                  key={perk.title}
                  className="group flex gap-3 sm:gap-4 items-start p-4 border border-zinc-800 hover:border-amber-500/25 hover:bg-amber-500/3 transition-all duration-300"
                >
                  <div className="mt-0.5 w-9 h-9 sm:w-10 sm:h-10 shrink-0 flex items-center justify-center border border-zinc-700 bg-zinc-800/80 group-hover:border-amber-500/40 group-hover:bg-amber-500/8 transition-all duration-300">
                    <Icon size={14} className="text-amber-500" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white mb-1">{perk.title}</div>
                    <div className="text-xs text-zinc-500 leading-relaxed">{perk.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
