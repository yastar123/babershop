const images = [
  {
    src: 'https://images.pexels.com/photos/1570807/pexels-photo-1570807.jpeg?auto=compress&cs=tinysrgb&w=600',
    label: 'Fade Cut',
    span: 'col-span-1 row-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg?auto=compress&cs=tinysrgb&w=600',
    label: 'Classic Pompadour',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.pexels.com/photos/2076596/pexels-photo-2076596.jpeg?auto=compress&cs=tinysrgb&w=600',
    label: 'Beard Detail',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.pexels.com/photos/3998421/pexels-photo-3998421.jpeg?auto=compress&cs=tinysrgb&w=600',
    label: 'Hot Towel Shave',
    span: 'col-span-2 row-span-1',
  },
  {
    src: 'https://images.pexels.com/photos/3998422/pexels-photo-3998422.jpeg?auto=compress&cs=tinysrgb&w=600',
    label: 'Signature Style',
    span: 'col-span-1 row-span-1',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-28 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-10 bg-amber-500" />
              <span className="text-amber-500 text-xs font-bold tracking-[0.25em] uppercase">
                Our Work
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black leading-tight">
              Cuts That
              <br />
              <span className="text-amber-500">Speak Volumes</span>
            </h2>
          </div>
          <p className="text-zinc-500 max-w-xs text-sm leading-relaxed">
            Every style in our gallery is a testament to precision, creativity,
            and the art of barbering done right.
          </p>
        </div>

        <div className="grid grid-cols-3 grid-rows-3 gap-2 h-[600px]">
          {images.map((img) => (
            <div
              key={img.label}
              className={`group relative overflow-hidden ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-zinc-950/0 group-hover:bg-zinc-950/60 transition-all duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-white font-bold text-sm tracking-wider uppercase">
                  {img.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
