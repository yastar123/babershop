import { Scissors, Zap, Smile, Wind } from 'lucide-react';

const services = [
  {
    num: '01',
    icon: Scissors,
    title: 'Signature Haircut',
    description:
      'Potongan yang disesuaikan dengan bentuk wajah, gaya hidup, dan selera pribadimu. Termasuk konsultasi, cuci rambut, potong, dan styling.',
    price: 'Rp 150.000',
    duration: '60 menit',
    highlight: true,
  },
  {
    num: '02',
    icon: Zap,
    title: 'Beard Sculpting',
    description:
      'Pembentukan jenggot presisi dengan perawatan handuk panas, minyak premium, dan finishing pisau cukur lurus.',
    price: 'Rp 95.000',
    duration: '45 menit',
    highlight: false,
  },
  {
    num: '03',
    icon: Smile,
    title: 'Hot Towel Shave',
    description:
      'Cukuran klasik dengan pisau cukur lurus, pre-shave oil, persiapan handuk panas, dan aftercare balm untuk hasil paling halus.',
    price: 'Rp 120.000',
    duration: '50 menit',
    highlight: false,
  },
  {
    num: '04',
    icon: Wind,
    title: 'Full Grooming Package',
    description:
      'Pengalaman lengkap — potong rambut, sculpting jenggot, hot towel shave, pijat kulit kepala, dan produk styling premium.',
    price: 'Rp 285.000',
    duration: '120 menit',
    highlight: false,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 sm:py-32 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16" data-reveal>
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-12 bg-amber-500" />
              <span className="text-amber-500 text-xs font-bold tracking-[0.3em] uppercase">
                Apa yang Kami Tawarkan
              </span>
            </div>
            <h2 className="text-heading text-white">
              Layanan untuk<br />
              <span className="text-gradient">Pria Modern</span>
            </h2>
          </div>
          <p className="text-zinc-500 max-w-sm leading-relaxed text-sm md:text-right" data-reveal data-delay="200">
            Setiap layanan dikerjakan oleh barber master berpengalaman,
            menggunakan produk dan peralatan premium pilihan.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-800">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                data-reveal
                data-delay={`${i * 100}`}
                className={`group relative p-7 sm:p-8 flex flex-col gap-5 transition-all duration-400 cursor-pointer ${
                  service.highlight
                    ? 'bg-amber-500'
                    : 'bg-zinc-900 hover:bg-zinc-800 hover:shadow-[0_20px_60px_rgba(245,158,11,0.08)] hover:-translate-y-1'
                }`}
              >
                {/* Service number */}
                <span
                  className={`absolute top-7 right-7 font-black text-5xl leading-none select-none pointer-events-none ${
                    service.highlight ? 'text-zinc-950/10' : 'text-zinc-800 group-hover:text-zinc-700'
                  } transition-colors duration-300`}
                >
                  {service.num}
                </span>

                {service.highlight && (
                  <span className="absolute top-5 left-5 text-[9px] font-black tracking-widest uppercase bg-zinc-950 text-amber-500 px-2.5 py-1">
                    Terpopuler
                  </span>
                )}

                <div
                  className={`mt-6 w-11 h-11 flex items-center justify-center border transition-all duration-300 ${
                    service.highlight
                      ? 'border-zinc-950/30 bg-zinc-950/10'
                      : 'border-zinc-700 group-hover:border-amber-500/50 group-hover:bg-amber-500/5'
                  }`}
                >
                  <Icon
                    size={18}
                    className={service.highlight ? 'text-zinc-950' : 'text-amber-500'}
                  />
                </div>

                <div className="flex-1">
                  <h3
                    className={`text-base font-bold mb-2.5 ${
                      service.highlight ? 'text-zinc-950' : 'text-white'
                    }`}
                  >
                    {service.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      service.highlight ? 'text-zinc-800' : 'text-zinc-500'
                    }`}
                  >
                    {service.description}
                  </p>
                </div>

                <div className="flex items-end justify-between pt-4 border-t border-black/10">
                  <div>
                    <div
                      className={`font-black text-lg ${
                        service.highlight ? 'text-zinc-950' : 'text-white'
                      }`}
                    >
                      {service.price}
                    </div>
                    <div
                      className={`text-xs mt-0.5 ${
                        service.highlight ? 'text-zinc-800' : 'text-zinc-600'
                      }`}
                    >
                      {service.duration}
                    </div>
                  </div>
                  <a
                    href="#booking"
                    className={`btn-shimmer text-xs font-bold tracking-widest uppercase border px-4 py-2 transition-all duration-300 ${
                      service.highlight
                        ? 'border-zinc-950 text-zinc-950 hover:bg-zinc-950 hover:text-amber-500'
                        : 'border-zinc-700 text-zinc-400 hover:border-amber-500 hover:text-amber-500 hover:bg-amber-500/5'
                    }`}
                  >
                    Pesan
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
