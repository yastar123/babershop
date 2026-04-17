const items = [
  'NobleCut',
  'Premium Barber',
  'Jakarta',
  'Sejak 2012',
  'Master Barbers',
  'Presisi Terbaik',
  'Hot Towel Shave',
  'Booking Online',
  'Suite Privat',
  'Kepuasan Terjamin',
];

export default function MarqueeStrip() {
  const doubled = [...items, ...items];
  return (
    <div className="bg-amber-500 py-3.5 sm:py-4 overflow-hidden" aria-hidden="true">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center shrink-0 text-zinc-950 font-black text-[10px] sm:text-xs tracking-[0.25em] uppercase"
          >
            <span className="px-5 sm:px-7">{item}</span>
            <span className="text-zinc-950/30 text-[7px]">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
