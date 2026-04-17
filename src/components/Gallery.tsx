import { ArrowRight, ZoomIn } from 'lucide-react';

const images = [
  {
    src: 'https://images.pexels.com/photos/1570807/pexels-photo-1570807.jpeg?auto=compress&cs=tinysrgb&w=900',
    label: 'Fade Cut',
    tag: 'Potong',
    col: 'lg:col-span-1',
    row: 'lg:row-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg?auto=compress&cs=tinysrgb&w=700',
    label: 'Classic Pompadour',
    tag: 'Styling',
    col: 'lg:col-span-1',
    row: 'lg:row-span-1',
  },
  {
    src: 'https://images.pexels.com/photos/2076596/pexels-photo-2076596.jpeg?auto=compress&cs=tinysrgb&w=700',
    label: 'Detail Jenggot',
    tag: 'Jenggot',
    col: 'lg:col-span-1',
    row: 'lg:row-span-1',
  },
  {
    src: 'https://images.pexels.com/photos/3998421/pexels-photo-3998421.jpeg?auto=compress&cs=tinysrgb&w=900',
    label: 'Hot Towel Shave',
    tag: 'Cukur',
    col: 'lg:col-span-2',
    row: 'lg:row-span-1',
  },
  {
    src: 'https://images.pexels.com/photos/3998422/pexels-photo-3998422.jpeg?auto=compress&cs=tinysrgb&w=700',
    label: 'Gaya Signature',
    tag: 'Signature',
    col: 'lg:col-span-1',
    row: 'lg:row-span-1',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 sm:py-32 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div data-reveal>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-amber-500" />
              <span className="text-amber-500 text-xs font-bold tracking-[0.35em] uppercase">
                Karya Kami
              </span>
            </div>
            <h2 className="text-heading text-white">
              Potongan yang<br />
              <span className="text-gradient">Berbicara Sendiri</span>
            </h2>
          </div>
          <div className="flex items-end gap-8" data-reveal data-delay="200">
            <p className="text-zinc-500 max-w-xs text-sm leading-relaxed">
              Setiap gaya adalah bukti presisi, kreativitas, dan seni
              barbering yang dikerjakan sepenuh hati.
            </p>
            <a
              href="#booking"
              className="btn-shimmer shrink-0 inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase border border-amber-500/30 text-amber-500 px-5 py-3 hover:bg-amber-500 hover:text-zinc-950 hover:border-amber-500 transition-all duration-300"
            >
              Pesan
              <ArrowRight size={12} />
            </a>
          </div>
        </div>

        {/* Desktop mosaic grid */}
        <div
          className="hidden lg:grid grid-cols-3 grid-rows-3 gap-2 h-[620px]"
          data-reveal
          data-delay="100"
        >
          {images.map((img) => (
            <div
              key={img.label}
              className={`group relative overflow-hidden ${img.col} ${img.row}`}
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.08]"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
              {/* Zoom icon */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                <div className="w-9 h-9 bg-amber-500/90 flex items-center justify-center">
                  <ZoomIn size={14} className="text-zinc-950" />
                </div>
              </div>
              {/* Tag */}
              <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                <span className="text-[9px] font-black tracking-widest uppercase bg-zinc-950/80 text-amber-400 px-2.5 py-1 border border-amber-500/20">
                  {img.tag}
                </span>
              </div>
              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                <span className="text-white font-bold text-sm tracking-wider uppercase block">
                  {img.label}
                </span>
                <div className="h-px w-8 bg-amber-500 mt-2" />
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: 2-column simple grid */}
        <div className="lg:hidden grid grid-cols-2 gap-2" data-reveal>
          {images.map((img) => (
            <div
              key={img.label}
              className={`group relative overflow-hidden ${img.label === 'Hot Towel Shave' ? 'col-span-2' : ''} aspect-square`}
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                <span className="text-white font-bold text-xs tracking-wide uppercase">{img.label}</span>
                <span className="text-[8px] font-bold tracking-widest uppercase bg-amber-500 text-zinc-950 px-2 py-0.5">{img.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
