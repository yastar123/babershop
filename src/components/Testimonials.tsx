import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rafi Hartono',
    role: 'Creative Director',
    image:
      'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100',
    rating: 5,
    text: 'Sudah 3 tahun saya setia ke NobleCut dan tidak akan pindah ke tempat lain. Perhatian mereka terhadap detail sangat luar biasa — mereka selalu ingat persis bagaimana saya suka fade saya setiap kali.',
  },
  {
    name: 'Dimas Santoso',
    role: 'Analis Keuangan',
    image:
      'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
    rating: 5,
    text: 'Pengalaman hot towel shave di sini tidak ada duanya. Ini bukan sekadar sesi grooming — ini adalah 50 menit relaksasi total. Saya keluar merasa seperti orang baru yang penuh percaya diri.',
  },
  {
    name: 'Bima Prakoso',
    role: 'Pengusaha',
    image:
      'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100',
    rating: 5,
    text: 'Full grooming package sebelum pernikahan saya benar-benar sempurna. Tim memastikan setiap detail tanpa cela. Sejak saat itu saya jadi pelanggan setia — sangat direkomendasikan!',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-28 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-amber-500" />
            <span className="text-amber-500 text-xs font-bold tracking-[0.3em] uppercase">
              Cerita Pelanggan
            </span>
            <div className="h-px w-12 bg-amber-500" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black">
            Kata Mereka yang
            <br />
            <span className="text-amber-500">Percaya pada Kami</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`relative p-8 flex flex-col gap-6 transition-all duration-300 ${
                i === 1
                  ? 'bg-amber-500 shadow-xl shadow-amber-500/20'
                  : 'bg-zinc-800 hover:bg-zinc-750 border border-zinc-700 hover:border-zinc-600 hover:-translate-y-1'
              }`}
            >
              <Quote
                size={36}
                className={`${i === 1 ? 'text-zinc-950/15' : 'text-amber-500/15'} absolute top-6 right-6`}
              />

              <div className="flex items-center gap-1">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    size={14}
                    className={`fill-current ${i === 1 ? 'text-zinc-950' : 'text-amber-500'}`}
                  />
                ))}
              </div>

              <p
                className={`text-sm leading-relaxed ${
                  i === 1 ? 'text-zinc-900' : 'text-zinc-400'
                }`}
              >
                "{t.text}"
              </p>

              <div className={`flex items-center gap-3 mt-auto pt-5 border-t ${i === 1 ? 'border-zinc-950/15' : 'border-zinc-700'}`}>
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-offset-2 ring-offset-transparent ring-transparent"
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
                      i === 1 ? 'text-zinc-800' : 'text-zinc-600'
                    }`}
                  >
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-700/60">
          {[
            { value: '4.9', label: 'Rating Google' },
            { value: '50K+', label: 'Pelanggan Dilayani' },
            { value: '98%', label: 'Tingkat Kembali' },
            { value: '12+', label: 'Tahun Kepercayaan' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-zinc-900 py-9 text-center group hover:bg-zinc-800 transition-colors duration-300"
            >
              <div className="text-3xl md:text-4xl font-black text-amber-500 mb-1.5 group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </div>
              <div className="text-xs text-zinc-500 tracking-widest uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
