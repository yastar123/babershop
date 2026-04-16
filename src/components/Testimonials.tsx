import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rafi Hartono',
    role: 'Creative Director',
    image:
      'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100',
    rating: 5,
    text: "I've been coming to NobleCut for 3 years and I wouldn't go anywhere else. The attention to detail is unmatched — they remember exactly how I like my fade every single time.",
  },
  {
    name: 'Dimas Santoso',
    role: 'Financial Analyst',
    image:
      'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
    rating: 5,
    text: "The hot towel shave experience here is like nothing else. It's not just a grooming session — it's 50 minutes of pure relaxation. I walk out feeling like a new man.",
  },
  {
    name: 'Bima Prakoso',
    role: 'Entrepreneur',
    image:
      'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100',
    rating: 5,
    text: "The full grooming package before my wedding was absolutely perfect. The team made sure every detail was flawless. I've been a loyal client ever since — highly recommended.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-28 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-10 bg-amber-500" />
            <span className="text-amber-500 text-xs font-bold tracking-[0.25em] uppercase">
              Client Stories
            </span>
            <div className="h-px w-10 bg-amber-500" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black">
            Words From Our
            <br />
            <span className="text-amber-500">Loyal Clients</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`relative p-8 flex flex-col gap-6 transition-all duration-300 ${
                i === 1
                  ? 'bg-amber-500'
                  : 'bg-zinc-800 hover:bg-zinc-700 border border-zinc-700'
              }`}
            >
              <Quote
                size={32}
                className={`${i === 1 ? 'text-zinc-950/20' : 'text-amber-500/20'} absolute top-6 right-6`}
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

              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-black/10">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover"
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
                    className={`text-xs ${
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

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-700">
          {[
            { value: '4.9', label: 'Google Rating' },
            { value: '50K+', label: 'Clients Served' },
            { value: '98%', label: 'Return Rate' },
            { value: '12+', label: 'Years of Trust' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-zinc-900 py-8 text-center"
            >
              <div className="text-3xl md:text-4xl font-black text-amber-500 mb-1">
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
