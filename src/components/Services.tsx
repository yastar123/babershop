import { Scissors, Zap, Smile, Wind, Sparkles, ArrowRight } from 'lucide-react';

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
    tag: 'Terpopuler',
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
    tag: null,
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
    tag: null,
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
    tag: 'Hemat 20%',
  },
  {
    num: '05',
    icon: Sparkles,
    title: 'Perawatan Kulit Kepala',
    description:
      'Perawatan mendalam dengan scrub eksfoliasi, serum revitalisasi, dan pijat relaksasi untuk kulit kepala sehat dan rambut kuat.',
    price: 'Rp 175.000',
    duration: '60 menit',
    highlight: false,
    tag: null,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 lg:py-32 bg-[#050505] relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/3 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16 lg:mb-20">
          <div data-reveal>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-10 bg-amber-500" />
              <span className="text-amber-500 text-xs font-bold tracking-[0.35em] uppercase">
                Apa yang Kami Tawarkan
              </span>
            </div>
            <h2 className="text-heading text-white">
              Layanan untuk<br />
              <span className="text-gradient">Pria Modern</span>
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end gap-5 lg:max-w-sm" data-reveal data-delay="200">
            <p className="text-zinc-500 leading-relaxed text-sm flex-1">
              Setiap layanan dikerjakan oleh barber master berpengalaman,
              menggunakan produk dan peralatan premium pilihan terbaik.
            </p>
            <a
              href="#booking"
              className="btn-shimmer shrink-0 inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-zinc-950 bg-amber-500 px-5 py-3 hover:bg-amber-400 transition-all duration-300"
            >
              Pesan Kini
              <ArrowRight size={12} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Cards — 1 col mobile, 2 col sm, 3 col lg, first row 3 + second row 2 centered */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-800/60"
          data-reveal
          data-delay="100"
        >
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                data-reveal
                data-delay={`${i * 100}`}
                className={`group relative flex flex-col gap-5 p-6 sm:p-7 lg:p-8 transition-colors duration-500 ${
                  service.highlight
                    ? 'bg-amber-500'
                    : 'bg-[#0d0d0d] hover:bg-zinc-900'
                }`}
              >
                {/* Decorative number */}
                <span
                  className={`absolute top-5 right-5 font-black text-[4rem] leading-none select-none pointer-events-none tracking-tighter ${
                    service.highlight ? 'text-zinc-950/10' : 'text-zinc-800/60 group-hover:text-zinc-700/60'
                  } transition-colors duration-300`}
                  aria-hidden="true"
                >
                  {service.num}
                </span>

                {/* Tag */}
                {service.tag && (
                  <span
                    className={`absolute top-5 left-5 text-[9px] font-black tracking-widest uppercase px-2.5 py-1 ${
                      service.highlight
                        ? 'bg-zinc-950 text-amber-500'
                        : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                    }`}
                  >
                    {service.tag}
                  </span>
                )}

                {/* Icon */}
                <div
                  className={`mt-8 w-10 h-10 flex items-center justify-center border transition-all duration-300 ${
                    service.highlight
                      ? 'border-zinc-950/20 bg-zinc-950/10'
                      : 'border-zinc-800 group-hover:border-amber-500/40 group-hover:bg-amber-500/5'
                  }`}
                >
                  <Icon size={16} className={service.highlight ? 'text-zinc-950' : 'text-amber-500'} aria-hidden="true" />
                </div>

                {/* Text */}
                <div className="flex-1">
                  <h3 className={`text-sm sm:text-base font-bold mb-2 tracking-tight ${service.highlight ? 'text-zinc-950' : 'text-white'}`}>
                    {service.title}
                  </h3>
                  <p className={`text-sm leading-relaxed ${service.highlight ? 'text-zinc-800' : 'text-zinc-500'}`}>
                    {service.description}
                  </p>
                </div>

                {/* Price + CTA */}
                <div className={`flex items-end justify-between pt-5 border-t ${service.highlight ? 'border-zinc-950/15' : 'border-zinc-800'}`}>
                  <div>
                    <div className={`font-black text-base sm:text-lg ${service.highlight ? 'text-zinc-950' : 'text-white'}`}>
                      {service.price}
                    </div>
                    <div className={`text-xs mt-0.5 ${service.highlight ? 'text-zinc-700' : 'text-zinc-600'}`}>
                      {service.duration}
                    </div>
                  </div>
                  <a
                    href="#booking"
                    className={`btn-shimmer text-[10px] font-bold tracking-widest uppercase border px-3 sm:px-4 py-2 transition-all duration-300 ${
                      service.highlight
                        ? 'border-zinc-950/50 text-zinc-950 hover:bg-zinc-950 hover:text-amber-500'
                        : 'border-zinc-700 text-zinc-500 hover:border-amber-500 hover:text-amber-400 hover:bg-amber-500/5'
                    }`}
                  >
                    Pilih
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
