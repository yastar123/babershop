import { Award, Clock, Shield, Users } from 'lucide-react';

const perks = [
  {
    icon: Award,
    title: 'Barber Master',
    desc: 'Semua barber kami adalah profesional bersertifikat dengan pengalaman 5+ tahun di bidangnya.',
  },
  {
    icon: Shield,
    title: 'Produk Premium',
    desc: 'Kami hanya menggunakan produk grooming terbaik dari merek internasional terpercaya.',
  },
  {
    icon: Clock,
    title: 'Tepat Waktu, Selalu',
    desc: 'Kami menghargai jadwalmu. Tidak ada antrian panjang — hanya keahlian murni.',
  },
  {
    icon: Users,
    title: 'Suite Privat',
    desc: 'Suite privat eksklusif untuk pengalaman grooming yang sepenuhnya personal dan nyaman.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-zinc-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">
          {/* Image side */}
          <div className="relative" data-reveal="left">
            {/* Decorative border frames */}
            <div className="absolute -top-5 -left-5 w-2/3 h-2/3 border border-amber-500/15 pointer-events-none z-0" />
            <div className="absolute -bottom-5 -right-5 w-2/3 h-2/3 border border-zinc-700/50 pointer-events-none z-0" />

            {/* Main image */}
            <div className="relative z-10 img-reveal aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5]">
              <img
                src="https://images.pexels.com/photos/3998416/pexels-photo-3998416.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Barber profesional sedang bekerja"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent" />
            </div>

            {/* Year badge */}
            <div className="absolute -bottom-4 sm:-bottom-6 right-0 sm:-right-6 bg-amber-500 px-6 py-5 z-20 shadow-2xl shadow-amber-500/20">
              <div className="text-3xl sm:text-4xl font-black text-zinc-950 leading-none">2012</div>
              <div className="text-[10px] font-bold tracking-widest uppercase text-zinc-800 mt-1.5">
                Berdiri di Jakarta
              </div>
            </div>

            {/* Floating stat badge */}
            <div className="absolute top-6 -right-0 sm:-right-8 bg-zinc-950/90 backdrop-blur-sm border border-zinc-800 px-5 py-4 z-20 hidden sm:block">
              <div className="text-amber-500 font-black text-2xl leading-none">98%</div>
              <div className="text-zinc-500 text-[10px] tracking-widest uppercase mt-1">Pelanggan Kembali</div>
            </div>
          </div>

          {/* Content side */}
          <div>
            <div className="flex items-center gap-3 mb-6" data-reveal data-delay="100">
              <div className="h-px w-12 bg-amber-500" />
              <span className="text-amber-500 text-xs font-bold tracking-[0.3em] uppercase">
                Kisah Kami
              </span>
            </div>

            <h2 className="text-heading text-white mb-7" data-reveal data-delay="150">
              Lebih dari Sekedar Potong —<br />
              <span className="text-gradient">Sebuah Ritual</span>
            </h2>

            <p className="text-zinc-400 leading-relaxed mb-5 text-sm sm:text-base" data-reveal data-delay="200">
              Berdiri sejak 2012, NobleCut lahir dari satu visi tunggal: membawa
              kembali seni barbering tradisional yang hilang ke era modern.
              Kami percaya setiap pria berhak mendapatkan tempat di mana ia
              bisa bersantai, menjadi dirinya sendiri, dan pergi dengan tampilan terbaiknya.
            </p>
            <p className="text-zinc-400 leading-relaxed mb-10 text-sm sm:text-base" data-reveal data-delay="250">
              Toko kami memadukan kehangatan kursi barber klasik dengan presisi
              teknik kontemporer. Dari jabat tangan pertama hingga momen cermin
              terakhir — semua yang kami lakukan adalah disengaja dan penuh perhatian.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" data-reveal data-delay="300">
              {perks.map((perk, i) => {
                const Icon = perk.icon;
                return (
                  <div
                    key={perk.title}
                    className="group flex gap-4 items-start p-4 border border-zinc-800 hover:border-amber-500/30 hover:bg-amber-500/3 transition-all duration-300"
                  >
                    <div className="mt-0.5 w-10 h-10 shrink-0 flex items-center justify-center border border-zinc-700 bg-zinc-800/80 group-hover:border-amber-500/40 group-hover:bg-amber-500/8 transition-all duration-300">
                      <Icon size={16} className="text-amber-500" />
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
      </div>
    </section>
  );
}
