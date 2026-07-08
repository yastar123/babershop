import { Scissors, MapPin, Phone, Mail, Instagram, Facebook, Twitter, ArrowRight } from 'lucide-react';

const footerLinks = [
  'Signature Haircut',
  'Beard Sculpting',
  'Hot Towel Shave',
  'Full Grooming Package',
  'Perawatan Kulit Kepala',
];

const hours: { day: string; time: string; open: number; close: number; days: number[] }[] = [
  { day: 'Sen – Jum', time: '09:00 – 20:00', open: 9,  close: 20, days: [1,2,3,4,5] },
  { day: 'Sabtu',     time: '09:00 – 18:00', open: 9,  close: 18, days: [6] },
  { day: 'Minggu',    time: '10:00 – 16:00', open: 10, close: 16, days: [0] },
];

function getIsOpen(): boolean {
  const now = new Date();
  // WIB = UTC+7
  const wib = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }));
  const dayOfWeek = wib.getDay();          // 0=Sun,1=Mon,...6=Sat
  const hour = wib.getHours() + wib.getMinutes() / 60;

  const schedule = hours.find(h => h.days.includes(dayOfWeek));
  if (!schedule) return false;
  return hour >= schedule.open && hour < schedule.close;
}

const socialLinks = [
  { Icon: Instagram, href: '#', label: 'Instagram NobleCut' },
  { Icon: Facebook,  href: '#', label: 'Facebook NobleCut'  },
  { Icon: Twitter,   href: '#', label: 'Twitter NobleCut'   },
];

export default function Footer() {
  const isOpen = getIsOpen();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] border-t border-zinc-900 relative overflow-hidden">
      {/* Giant NOBLECUT watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        aria-hidden="true"
      >
        <span
          className="font-black text-white/[0.018] whitespace-nowrap leading-none tracking-tighter"
          style={{ fontSize: 'clamp(3rem, 13vw, 12rem)' }}
        >
          NOBLECUT
        </span>
      </div>

      {/* ── CTA strip ── */}
      <div className="relative border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-10 lg:py-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-bold tracking-[0.35em] uppercase text-amber-500 mb-2">
                Siap Tampil Terbaik?
              </p>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-black text-white leading-snug">
                Pesan sesimu sekarang dan rasakan perbedaannya.
              </h3>
            </div>
            <a
              href="#booking"
              className="btn-shimmer shrink-0 inline-flex items-center gap-2.5 px-6 py-3 sm:px-7 sm:py-3.5 bg-amber-500 text-zinc-950 font-black text-xs sm:text-sm tracking-widest uppercase hover:bg-amber-400 hover:shadow-[0_8px_30px_rgba(245,158,11,0.35)] transition-all duration-300 group"
            >
              Pesan Sekarang
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform duration-300" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* ── Main footer grid ── */}
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-12 lg:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6 lg:gap-8">

          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <a href="#" className="inline-flex items-center gap-2.5 mb-4 group">
              <div className="w-8 h-8 bg-amber-500 flex items-center justify-center group-hover:bg-amber-400 transition-colors duration-300 shrink-0">
                <Scissors size={15} className="text-zinc-950 rotate-45" aria-hidden="true" />
              </div>
              <span className="text-base sm:text-lg font-bold tracking-wider uppercase text-white">
                Noble<span className="text-amber-500">Cut</span>
              </span>
            </a>
            <p className="text-zinc-600 text-sm leading-relaxed mb-5 max-w-xs">
              Destinasi utama Jakarta untuk barbering klasik dan grooming modern.
              Di mana setiap pria pergi dengan tampilan terbaiknya.
            </p>
            <div className="flex items-center gap-2">
              {socialLinks.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 border border-zinc-800 flex items-center justify-center text-zinc-600 hover:border-amber-500 hover:text-amber-500 hover:bg-amber-500/5 transition-all duration-300"
                >
                  <Icon size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Layanan */}
          <div className="col-span-1">
            <h4 className="text-[10px] font-bold tracking-[0.25em] uppercase text-zinc-400 mb-4 border-accent inline-block pb-1">
              Layanan
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    className="text-xs sm:text-sm text-zinc-600 hover:text-amber-400 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-300 text-amber-500 font-bold text-xs shrink-0" aria-hidden="true">›</span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Jam Buka */}
          <div className="col-span-1">
            <h4 className="text-[10px] font-bold tracking-[0.25em] uppercase text-zinc-400 mb-4 border-accent inline-block pb-1">
              Jam Buka
            </h4>
            <ul className="space-y-3">
              {hours.map((item) => (
                <li key={item.day} className="flex flex-col xs:flex-row xs:justify-between xs:items-center gap-0.5">
                  <span className="text-xs sm:text-sm text-zinc-600">{item.day}</span>
                  <span className="text-xs sm:text-sm text-zinc-300 font-medium tabular-nums">{item.time}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-4 border-t border-zinc-900">
              <span className="inline-flex items-center gap-2 text-xs font-bold" style={{ color: isOpen ? '#34d399' : '#f87171' }}>
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{
                    backgroundColor: isOpen ? '#34d399' : '#f87171',
                    animation: isOpen ? 'ping-soft 2.2s ease infinite' : 'none',
                  }}
                  aria-hidden="true"
                />
                {isOpen ? 'Sedang Buka' : 'Sedang Tutup'}
              </span>
            </div>
          </div>

          {/* Kontak */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-1">
            <h4 className="text-[10px] font-bold tracking-[0.25em] uppercase text-zinc-400 mb-4 border-accent inline-block pb-1">
              Kontak
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={13} className="text-amber-500 mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  Jl. Sudirman No. 88, Menteng,<br />Jakarta Pusat 10310
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={13} className="text-amber-500 shrink-0" aria-hidden="true" />
                <a href="tel:+628001234567" className="text-xs sm:text-sm text-zinc-600 hover:text-amber-400 transition-colors duration-300">
                  +62 800 1234 567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={13} className="text-amber-500 shrink-0" aria-hidden="true" />
                <a href="mailto:halo@noblecut.id" className="text-xs sm:text-sm text-zinc-600 hover:text-amber-400 transition-colors duration-300 break-all">
                  halo@noblecut.id
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 sm:mt-12 pt-5 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-zinc-700 text-center sm:text-left">
            © {year} NobleCut. Seluruh hak cipta dilindungi.
          </p>
          <div className="flex items-center gap-4 sm:gap-6 text-xs text-zinc-700">
            <a href="#" className="hover:text-zinc-400 transition-colors duration-300">Kebijakan Privasi</a>
            <span className="text-zinc-900" aria-hidden="true">·</span>
            <a href="#" className="hover:text-zinc-400 transition-colors duration-300">Syarat & Ketentuan</a>
            <span className="text-zinc-900" aria-hidden="true">·</span>
            <a href="/admin/login" className="hover:text-zinc-500 transition-colors duration-300">Admin</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
