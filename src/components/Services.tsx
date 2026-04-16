import { Scissors, Zap, Smile, Wind } from 'lucide-react';

const services = [
  {
    icon: Scissors,
    title: 'Signature Haircut',
    description:
      'Potongan yang disesuaikan dengan bentuk wajah, gaya hidup, dan selera pribadimu. Termasuk konsultasi, cuci rambut, potong, dan styling.',
    price: 'Rp 150.000',
    duration: '60 menit',
    highlight: true,
  },
  {
    icon: Zap,
    title: 'Beard Sculpting',
    description:
      'Pembentukan dan pemangkasan jenggot presisi dengan perawatan handuk panas, minyak premium, dan finishing pisau cukur lurus.',
    price: 'Rp 95.000',
    duration: '45 menit',
    highlight: false,
  },
  {
    icon: Smile,
    title: 'Hot Towel Shave',
    description:
      'Cukuran klasik dengan pisau cukur lurus, pre-shave oil, persiapan handuk panas, dan aftercare balm untuk hasil paling halus.',
    price: 'Rp 120.000',
    duration: '50 menit',
    highlight: false,
  },
  {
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
    <section id="services" className="py-28 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-amber-500" />
              <span className="text-amber-500 text-xs font-bold tracking-[0.3em] uppercase">
                Apa yang Kami Tawarkan
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black leading-tight">
              Layanan Dirancang untuk
              <br />
              <span className="text-amber-500">Pria Modern</span>
            </h2>
          </div>
          <p className="text-zinc-500 max-w-sm leading-relaxed text-sm">
            Setiap layanan dikerjakan oleh barber master dengan pengalaman bertahun-tahun,
            menggunakan hanya produk dan peralatan premium terbaik.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-800">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`group relative p-8 flex flex-col gap-5 transition-all duration-300 cursor-pointer ${
                  service.highlight
                    ? 'bg-amber-500 text-zinc-950'
                    : 'bg-zinc-900 hover:bg-zinc-800/80'
                }`}
              >
                {service.highlight && (
                  <span className="absolute top-5 right-5 text-[10px] font-black tracking-widest uppercase bg-zinc-950 text-amber-500 px-2.5 py-1">
                    Terpopuler
                  </span>
                )}
                <div
                  className={`w-12 h-12 flex items-center justify-center border transition-all duration-300 ${
                    service.highlight
                      ? 'border-zinc-950/30 bg-zinc-950/10'
                      : 'border-zinc-700 group-hover:border-amber-500/60 group-hover:bg-amber-500/5'
                  }`}
                >
                  <Icon
                    size={20}
                    className={service.highlight ? 'text-zinc-950' : 'text-amber-500'}
                  />
                </div>

                <div>
                  <h3
                    className={`text-lg font-bold mb-2 ${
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

                <div className="mt-auto flex items-end justify-between">
                  <div>
                    <div
                      className={`text-xl font-black ${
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
                    className={`text-xs font-bold tracking-widest uppercase border px-4 py-2 transition-all duration-300 ${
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
