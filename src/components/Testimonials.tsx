import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rafi Hartono',
    role: 'Creative Director',
    image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100',
    rating: 5,
    text: 'Sudah 3 tahun saya setia ke NobleCut dan tidak akan pindah ke tempat lain. Perhatian mereka terhadap detail sangat luar biasa — selalu ingat persis bagaimana saya suka fade saya.',
  },
  {
    name: 'Dimas Santoso',
    role: 'Analis Keuangan',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
    rating: 5,
    text: 'Pengalaman hot towel shave di sini tidak ada duanya. Ini bukan sekadar sesi grooming — ini adalah 50 menit relaksasi total. Saya keluar merasa seperti orang baru yang percaya diri.',
  },
  {
    name: 'Bima Prakoso',
    role: 'Pengusaha',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100',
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
    <section id="testimonials" className="py-24 sm:py-32 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="text-center mb-14 sm:mb-20" data-reveal>
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-12 bg-amber-500" />
            <span className="text-amber-500 text-xs font-bold tracking-[0.3em] uppercase">
              Cerita Pelanggan
            </span>
            <div className="h-px w-12 bg-amber-500" />
          </div>
          <h2 className="text-heading text-white">
            Kata Mereka yang<br />
            <span className="text-gradient">Percaya pada Kami</span>
          </h2>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-12 sm:mb-16">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              data-reveal
              data-delay={`${i * 150}`}
              className={`relative p-7 sm:p-8 flex flex-col gap-6 transition-all duration-400 ${
                i === 1
                  ? 'bg-amber-500 shadow-2xl shadow-amber-500/25 scale-[1.02] md:scale-[1.03]'
                  : 'bg-zinc-800 border border-zinc-700/60 hover:border-amber-500/20 hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(0,0,0,0.5)] card-glow'
              }`}
            >
              <Quote
                size={40}
                className={`absolute top-6 right-6 ${i === 1 ? 'text-zinc-950/10' : 'text-amber-500/10'}`}
              />

              <div className="flex items-center gap-1.5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    size={13}
                    className={`fill-current ${i === 1 ? 'text-zinc-950' : 'text-amber-500'}`}
                  />
                ))}
              </div>

              <p className={`text-sm leading-[1.8] flex-1 ${i === 1 ? 'text-zinc-900' : 'text-zinc-400'}`}>
                "{t.text}"
              </p>

              <div className={`flex items-center gap-3 pt-5 border-t ${i === 1 ? 'border-zinc-950/15' : 'border-zinc-700/60'}`}>
                <img
                  src={t.image}
                  alt={t.name}
                  className={`w-11 h-11 rounded-full object-cover ${i === 1 ? 'ring-2 ring-zinc-950/20' : 'ring-2 ring-zinc-700'}`}
                />
                <div>
                  <div className={`text-sm font-bold ${i === 1 ? 'text-zinc-950' : 'text-white'}`}>
                    {t.name}
                  </div>
                  <div className={`text-xs mt-0.5 ${i === 1 ? 'text-zinc-800' : 'text-zinc-600'}`}>
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-700/50" data-reveal data-delay="200">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="group bg-zinc-900 py-8 sm:py-10 text-center hover:bg-zinc-800 transition-colors duration-300"
            >
              <div className="text-gradient font-black text-3xl sm:text-4xl mb-2 group-hover:scale-110 transition-transform duration-300 origin-bottom inline-block">
                {stat.value}
              </div>
              <div className="text-xs text-zinc-500 tracking-widest uppercase">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
