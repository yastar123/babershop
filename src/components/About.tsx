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

        {/* ── Image side — full bleed to edges ── */}
        <div
          className="lg:col-span-2 relative h-[55vw] min-h-[340px] lg:h-auto"
          data-reveal="left"
        >
          <img
            src="https://images.pexels.com/photos/3998416/pexels-photo-3998416.jpeg?auto=compress&cs=tinysrgb&w=900"
            alt="Barber profesional NobleCut sedang bekerja"
            className="split-image-full object-cover object-top"
          />
          {/* Right-edge gradient to blend into content */}
          <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-r from-transparent to-zinc-900 hidden lg:block" />
          {/* Bottom edge gradient for mobile */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] to-transparent lg:hidden" />

          {/* Floating badges */}
          <div className="absolute bottom-8 right-8 sm:right-10 lg:right-12 bg-amber-500 px-6 py-5 shadow-2xl shadow-amber-500/20 z-20">
            <div className="text-3xl sm:text-4xl font-black text-zinc-950 leading-none">2012</div>
            <div className="text-[9px] sm:text-[10px] font-bold tracking-widest uppercase text-zinc-800 mt-1">
              Berdiri di Jakarta
            </div>
          </div>

          <div className="absolute top-8 right-8 sm:top-10 sm:right-10 glass-card px-5 py-4 z-20 hidden sm:block">
            <div className="text-amber-500 font-black text-2xl leading-none">98%</div>
            <div className="text-zinc-400 text-[9px] tracking-widest uppercase mt-1">Kembali Lagi</div>
          </div>
        </div>

        {/* ── Content side ── */}
        <div className="lg:col-span-3 bg-zinc-900 px-7 sm:px-12 lg:px-16 xl:px-20 py-16 sm:py-20 lg:py-28 relative">
          {/* Decorative vertical line */}
          <div className="absolute left-0 top-0 h-full w-[2px] bg-gradient-to-b from-transparent via-amber-500/30 to-transparent hidden lg:block" />

          {/* Label */}
          <div className="flex items-center gap-3 mb-6" data-reveal data-delay="100">
            <div className="h-px w-10 bg-amber-500" />
            <span className="text-amber-500 text-xs font-bold tracking-[0.35em] uppercase">
              Kisah Kami
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-heading text-white mb-7" data-reveal data-delay="150">
            Lebih dari Sekedar<br />
            Potong —{' '}
            <span className="text-gradient">Sebuah Ritual</span>
          </h2>

          <p className="text-zinc-400 leading-relaxed mb-5 text-sm sm:text-base" data-reveal data-delay="200">
            Berdiri sejak 2012, NobleCut lahir dari satu visi tunggal: membawa
            kembali seni barbering tradisional yang hilang ke era modern. Kami
            percaya setiap pria berhak mendapatkan tempat di mana ia bisa
            bersantai dan pergi dengan tampilan terbaiknya.
          </p>
          <p className="text-zinc-400 leading-relaxed mb-12 text-sm sm:text-base" data-reveal data-delay="250">
            Toko kami memadukan kehangatan kursi barber klasik dengan presisi
            teknik kontemporer. Dari jabat tangan pertama hingga momen cermin
            terakhir — semua yang kami lakukan penuh perhatian dan disengaja.
          </p>

          {/* Perks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" data-reveal data-delay="300">
            {perks.map((perk) => {
              const Icon = perk.icon;
              return (
                <div
                  key={perk.title}
                  className="group flex gap-4 items-start p-4 sm:p-5 border border-zinc-800 hover:border-amber-500/25 hover:bg-amber-500/3 transition-all duration-400"
                >
                  <div className="mt-0.5 w-10 h-10 shrink-0 flex items-center justify-center border border-zinc-700 bg-zinc-800/80 group-hover:border-amber-500/40 group-hover:bg-amber-500/8 transition-all duration-300">
                    <Icon size={15} className="text-amber-500" />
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
