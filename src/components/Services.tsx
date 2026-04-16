import { Scissors, Zap, Smile, Wind } from 'lucide-react';

const services = [
  {
    icon: Scissors,
    title: 'Signature Haircut',
    description:
      'A tailored cut crafted to your face shape, lifestyle, and personal style. Includes consultation, wash, cut, and style.',
    price: 85,
    duration: '60 min',
    highlight: true,
  },
  {
    icon: Zap,
    title: 'Beard Sculpting',
    description:
      'Precision beard shaping and sculpting with hot towel treatment, oils, and a straight razor finish for the perfect edge.',
    price: 55,
    duration: '45 min',
    highlight: false,
  },
  {
    icon: Smile,
    title: 'Hot Towel Shave',
    description:
      'A classic straight razor shave with pre-shave oil, hot towel prep, and aftercare balm for the smoothest finish.',
    price: 70,
    duration: '50 min',
    highlight: false,
  },
  {
    icon: Wind,
    title: 'Full Grooming Package',
    description:
      'The complete experience — haircut, beard sculpt, hot towel shave, scalp massage, and premium styling products.',
    price: 160,
    duration: '120 min',
    highlight: false,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-10 bg-amber-500" />
              <span className="text-amber-500 text-xs font-bold tracking-[0.25em] uppercase">
                What We Offer
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black leading-tight">
              Services Built for
              <br />
              <span className="text-amber-500">The Modern Gentleman</span>
            </h2>
          </div>
          <p className="text-zinc-500 max-w-sm leading-relaxed text-sm">
            Every service is performed by master barbers with years of
            experience, using only premium products and tools.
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
                    : 'bg-zinc-900 hover:bg-zinc-800'
                }`}
              >
                {service.highlight && (
                  <span className="absolute top-5 right-5 text-[10px] font-black tracking-widest uppercase bg-zinc-950 text-amber-500 px-2 py-1">
                    Popular
                  </span>
                )}
                <div
                  className={`w-12 h-12 flex items-center justify-center border ${
                    service.highlight
                      ? 'border-zinc-950/30 bg-zinc-950/10'
                      : 'border-zinc-700 group-hover:border-amber-500/50'
                  } transition-colors`}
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
                      className={`text-2xl font-black ${
                        service.highlight ? 'text-zinc-950' : 'text-white'
                      }`}
                    >
                      ${service.price}
                    </div>
                    <div
                      className={`text-xs ${
                        service.highlight ? 'text-zinc-800' : 'text-zinc-600'
                      }`}
                    >
                      {service.duration}
                    </div>
                  </div>
                  <a
                    href="#booking"
                    className={`text-xs font-bold tracking-widest uppercase border px-4 py-2 transition-colors ${
                      service.highlight
                        ? 'border-zinc-950 text-zinc-950 hover:bg-zinc-950 hover:text-amber-500'
                        : 'border-zinc-700 text-zinc-400 hover:border-amber-500 hover:text-amber-500'
                    }`}
                  >
                    Book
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
