import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rafi Hartono',
    role: 'Creative Director',
    image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=120',
    rating: 5,
    text: 'Sudah 3 tahun saya setia ke NobleCut dan tidak akan pindah ke tempat lain. Perhatian mereka terhadap detail sangat luar biasa — selalu ingat persis bagaimana saya suka fade saya.',
  },
  {
    name: 'Dimas Santoso',
    role: 'Analis Keuangan',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=120',
    rating: 5,
    text: 'Pengalaman hot towel shave di sini tidak ada duanya. Ini bukan sekadar sesi grooming — ini adalah 50 menit relaksasi total. Saya keluar merasa seperti orang baru yang percaya diri.',
  },
  {
    name: 'Bima Prakoso',
    role: 'Pengusaha',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=120',
    rating: 5,
    text: 'Full grooming package sebelum pernikahan saya benar-benar sempurna. Tim memastikan setiap detail tanpa cela. Sejak saat itu saya jadi pelanggan setia — sangat direkomendasikan!',
  },
];

const stats = [
  { value: '4.9', label: 'Rating Google' },
  { value: '50K+', label: 'Pelanggan Dilayani' },
  { value: '98%', label: 'Tingkat Kembali' },
  { value: '12+', label: 'Tahun Kepercayaan' },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-[#050505] relative overflow-hidden">
      {/* Subtle background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt=""
          className="w-full h-full object-cover opacity-[0.04]"
        />
      </div>

      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-500/5 blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="text-center mb-14 sm:mb-20" data-reveal>
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px w-14 bg-gradient-to-r from-transparent to-amber-500" />
            <span className="text-amber-500 text-xs font-bold tracking-[0.35em] uppercase">
              Cerita Pelanggan
            </span>
            <div className="h-px w-14 bg-gradient-to-l from-transparent to-amber-500" />
          </div>
          <h2 className="text-heading text-white">
            Kata Mereka yang<br />
            <span className="text-gradient">Percaya pada Kami</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mb-12 sm:mb-16">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              data-reveal
              data-delay={`${i * 150}`}
              className={`relative flex flex-col gap-6 p-7 sm:p-8 transition-all duration-500 ${
                i === 1
                  ? 'bg-amber-500 shadow-2xl shadow-amber-500/30 md:-translate-y-3 md:scale-[1.02]'
                  : 'glass-card card-glow'
              }`}
            >
              {/* Quote icon */}
              <Quote
                size={44}
                className={`absolute top-5 right-5 ${
                  i === 1 ? 'text-zinc-950/10' : 'text-amber-500/8'
                }`}
              />

              {/* Stars */}
              <div className="flex items-center gap-1">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    size={12}
                    className={`fill-current ${i === 1 ? 'text-zinc-950' : 'text-amber-500'}`}
                  />
                ))}
              </div>

              {/* Text */}
              <p
                className={`text-sm leading-[1.85] flex-1 ${
                  i === 1 ? 'text-zinc-900' : 'text-zinc-400'
                }`}
              >
                "{t.text}"
              </p>

              {/* Author */}
              <div
                className={`flex items-center gap-3 pt-5 border-t ${
                  i === 1 ? 'border-zinc-950/15' : 'border-white/8'
                }`}
              >
                <img
                  src={t.image}
                  alt={t.name}
                  className={`w-11 h-11 rounded-full object-cover ${
                    i === 1 ? 'ring-2 ring-zinc-950/20' : 'ring-1 ring-amber-500/20'
                  }`}
                />
                <div>
                  <div
                    className={`text-sm font-bold ${
                      i === 1 ? 'text-zinc-950' : 'text-white'
                    }`}
                  >
                    {t.name}
                  </div>
                  <div
                    className={`text-xs mt-0.5 ${
                      i === 1 ? 'text-zinc-700' : 'text-zinc-600'
                    }`}
                  >
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-800/50" data-reveal data-delay="200">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="group bg-zinc-900/80 py-9 sm:py-11 text-center hover:bg-zinc-900 transition-all duration-300"
            >
              <div className="text-gradient font-black text-3xl sm:text-4xl mb-2 group-hover:scale-110 transition-transform duration-400 origin-bottom inline-block">
                {stat.value}
              </div>
              <div className="text-[10px] text-zinc-500 tracking-[0.25em] uppercase">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
