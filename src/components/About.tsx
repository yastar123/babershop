import { Award, Clock, Shield, Users } from 'lucide-react';

const perks = [
  {
    icon: Award,
    title: 'Barber Master',
    desc: 'Semua barber kami adalah profesional bersertifikat dengan pengalaman 5+ tahun.',
  },
  {
    icon: Shield,
    title: 'Produk Premium',
    desc: 'Kami hanya menggunakan produk grooming terbaik dari merek internasional terpercaya.',
  },
  {
    icon: Clock,
    title: 'Tepat Waktu, Selalu',
    desc: 'Kami menghargai jadwalmu. Tidak ada antrian, tidak ada terburu-buru — hanya keahlian murni.',
  },
  {
    icon: Users,
    title: 'Suite Privat',
    desc: 'Suite privat eksklusif tersedia untuk pengalaman grooming yang sepenuhnya personal.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-28 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="relative z-10 aspect-[4/5] overflow-hidden">
              <img
                src="https://images.pexels.com/photos/3998416/pexels-photo-3998416.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Barber sedang bekerja"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-6 -right-6 bg-amber-500 p-7 z-20 hidden md:block shadow-xl">
              <div className="text-4xl font-black text-zinc-950">2012</div>
              <div className="text-xs font-bold tracking-widest uppercase text-zinc-800 mt-1">
                Berdiri di Jakarta
              </div>
            </div>

            <div className="absolute -top-6 -left-6 w-64 h-64 border border-zinc-700/60 -z-0" />
            <div className="absolute -top-3 -left-3 w-64 h-64 border border-amber-500/10 -z-0" />
          </div>

          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-12 bg-amber-500" />
              <span className="text-amber-500 text-xs font-bold tracking-[0.3em] uppercase">
                Kisah Kami
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black leading-tight mb-6">
              Lebih dari Sekedar Potong —
              <br />
              <span className="text-amber-500">Sebuah Ritual</span>
            </h2>

            <p className="text-zinc-400 leading-relaxed mb-4">
              Berdiri sejak 2012, NobleCut lahir dari satu visi tunggal: membawa
              kembali seni barbering tradisional yang hilang ke era modern.
              Kami percaya setiap pria berhak mendapatkan tempat di mana ia bisa
              bersantai, menjadi dirinya sendiri, dan pergi dengan tampilan terbaiknya.
            </p>
            <p className="text-zinc-400 leading-relaxed mb-10">
              Toko kami memadukan kehangatan kursi barber klasik dengan presisi
              teknik kontemporer. Dari jabat tangan pertama hingga momen cermin
              terakhir — semua yang kami lakukan adalah disengaja dan penuh perhatian.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {perks.map((perk) => {
                const Icon = perk.icon;
                return (
                  <div
                    key={perk.title}
                    className="flex gap-4 items-start group p-3 rounded-sm hover:bg-zinc-800/50 transition-colors duration-300"
                  >
                    <div className="mt-1 w-10 h-10 shrink-0 flex items-center justify-center border border-zinc-700 bg-zinc-800 group-hover:border-amber-500/50 group-hover:bg-amber-500/5 transition-all duration-300">
                      <Icon size={16} className="text-amber-500" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white mb-1">
                        {perk.title}
                      </div>
                      <div className="text-xs text-zinc-500 leading-relaxed">
                        {perk.desc}
                      </div>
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
