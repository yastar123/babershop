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
    <section id="about" className="bg-[#050505] overflow-x-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-5 items-stretch">

        {/* ── Image column ── */}
        <div className="lg:col-span-2 relative">
          {/* MOBILE / TABLET image — fixed height, scrolls with page */}
          <div className="relative overflow-hidden h-64 sm:h-80 md:h-96 lg:hidden">
            <img
              src="https://images.pexels.com/photos/3998416/pexels-photo-3998416.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="Barber profesional NobleCut sedang bekerja"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            {/* Bottom gradient fade into content section */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-zinc-900 to-transparent" />

            {/* Mobile badge: Year */}
            <div className="absolute bottom-5 right-4 sm:right-6 bg-amber-500 px-4 py-3 shadow-xl shadow-amber-500/20 z-10">
              <div className="text-2xl sm:text-3xl font-black text-zinc-950 leading-none">2012</div>
              <div className="text-[8px] sm:text-[9px] font-bold tracking-widest uppercase text-zinc-800 mt-0.5">
                Berdiri di Jakarta
              </div>
            </div>
            {/* Mobile badge: Return rate */}
            <div className="absolute top-4 right-4 sm:right-6 glass-card px-3 py-2 z-10">
              <div className="text-amber-500 font-black text-xl leading-none">98%</div>
              <div className="text-zinc-400 text-[8px] tracking-widest uppercase mt-0.5">Kembali Lagi</div>
            </div>
          </div>

          {/* DESKTOP image — fills full column height using absolute positioning */}
          <div className="hidden lg:block absolute inset-0 overflow-hidden">
            <img
              src="https://images.pexels.com/photos/3998416/pexels-photo-3998416.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="Barber profesional NobleCut sedang bekerja"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            {/* Right-edge blend into content */}
            <div className="absolute inset-y-0 right-0 w-2/5 bg-gradient-to-r from-transparent to-zinc-900" />

            {/* Desktop badge: Year */}
            <div className="absolute bottom-10 right-10 bg-amber-500 px-6 py-5 shadow-2xl shadow-amber-500/20 z-10">
              <div className="text-4xl font-black text-zinc-950 leading-none">2012</div>
              <div className="text-[10px] font-bold tracking-widest uppercase text-zinc-800 mt-1">
                Berdiri di Jakarta
              </div>
            </div>
            {/* Desktop badge: Return rate */}
            <div className="absolute top-10 right-10 glass-card px-5 py-4 z-10">
              <div className="text-amber-500 font-black text-2xl leading-none">98%</div>
              <div className="text-zinc-400 text-[9px] tracking-widest uppercase mt-1">Kembali Lagi</div>
            </div>
          </div>
        </div>

        {/* ── Content column ── */}
        <div className="lg:col-span-3 bg-zinc-900 px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 py-10 sm:py-14 lg:py-24 xl:py-28 relative">
          {/* Vertical accent line — desktop only */}
          <div className="absolute left-0 top-0 h-full w-[2px] bg-gradient-to-b from-transparent via-amber-500/30 to-transparent hidden lg:block" />

          {/* Label */}
          <div className="flex items-center gap-3 mb-5" data-reveal data-delay="100">
            <div className="h-px w-10 bg-amber-500 shrink-0" />
            <span className="text-amber-500 text-xs font-bold tracking-[0.35em] uppercase">Kisah Kami</span>
          </div>

          {/* Heading */}
          <h2 className="text-heading text-white mb-5 sm:mb-6" data-reveal data-delay="150">
            Lebih dari Sekedar Potong —{' '}
            <span className="text-gradient">Sebuah Ritual</span>
          </h2>

          <p className="text-zinc-400 leading-relaxed mb-4 text-sm sm:text-base" data-reveal data-delay="200">
            Berdiri sejak 2012, NobleCut lahir dari satu visi tunggal: membawa kembali
            seni barbering tradisional yang hilang ke era modern. Kami percaya setiap
            pria berhak mendapatkan tempat di mana ia bisa bersantai dan pergi dengan
            tampilan terbaiknya.
          </p>
          <p className="text-zinc-400 leading-relaxed mb-8 sm:mb-10 text-sm sm:text-base" data-reveal data-delay="250">
            Toko kami memadukan kehangatan kursi barber klasik dengan presisi teknik
            kontemporer. Dari jabat tangan pertama hingga momen cermin terakhir —
            semua yang kami lakukan penuh perhatian dan disengaja.
          </p>

          {/* Perks grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" data-reveal data-delay="300">
            {perks.map((perk) => {
              const Icon = perk.icon;
              return (
                <div
                  key={perk.title}
                  className="group flex gap-3 items-start p-4 border border-zinc-800 hover:border-amber-500/25 hover:bg-amber-500/3 transition-all duration-300"
                >
                  <div className="mt-0.5 w-9 h-9 shrink-0 flex items-center justify-center border border-zinc-700 bg-zinc-800 group-hover:border-amber-500/40 group-hover:bg-amber-500/8 transition-all duration-300">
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
