import { Scissors, MapPin, Phone, Mail, Instagram, Facebook, Twitter, ArrowRight } from 'lucide-react';

const footerLinks = [
  'Signature Haircut',
  'Beard Sculpting',
  'Hot Towel Shave',
  'Full Grooming Package',
  'Perawatan Kulit Kepala',
];

const hours = [
  { day: 'Sen – Jum', time: '09:00 – 20:00' },
  { day: 'Sabtu', time: '09:00 – 18:00' },
  { day: 'Minggu', time: '10:00 – 16:00' },
];

export default function Footer() {
  return (
    <footer className="bg-zinc-900 border-t border-zinc-800">
      {/* CTA strip */}
      <div className="border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-10 sm:py-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-amber-500 mb-2">
                Siap Tampil Terbaik?
              </p>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                Pesan sesimu sekarang dan rasakan perbedaannya.
              </h3>
            </div>
            <a
              href="#booking"
              className="btn-shimmer shrink-0 inline-flex items-center gap-3 px-7 py-3.5 bg-amber-500 text-zinc-950 font-black text-sm tracking-widest uppercase hover:bg-amber-400 hover:shadow-lg hover:shadow-amber-500/25 transition-all duration-300 group"
            >
              Pesan Sekarang
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="inline-flex items-center gap-2.5 mb-5 group">
              <div className="w-9 h-9 bg-amber-500 flex items-center justify-center group-hover:bg-amber-400 transition-colors duration-300">
                <Scissors size={18} className="text-zinc-950 rotate-45" />
              </div>
              <span className="text-xl font-bold tracking-wider uppercase text-white">
                Noble<span className="text-amber-500">Cut</span>
              </span>
            </a>
            <p className="text-zinc-500 text-sm leading-relaxed mb-6 max-w-xs">
              Destinasi utama Jakarta untuk barbering klasik dan grooming modern.
              Di mana setiap pria pergi dengan tampilan terbaiknya.
            </p>
            <div className="flex items-center gap-2.5">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 border border-zinc-700 flex items-center justify-center text-zinc-500 hover:border-amber-500 hover:text-amber-500 hover:bg-amber-500/5 transition-all duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-300 mb-5 border-accent inline-block pb-1">
              Layanan
            </h4>
            <ul className="space-y-3">
              {footerLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    className="text-sm text-zinc-500 hover:text-amber-400 transition-colors duration-300 flex items-center gap-0 group"
                  >
                    <span className="w-0 group-hover:w-4 overflow-hidden transition-all duration-300 text-amber-500 font-bold text-xs">›</span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-300 mb-5 border-accent inline-block pb-1">
              Jam Buka
            </h4>
            <ul className="space-y-3.5">
              {hours.map((item) => (
                <li key={item.day} className="flex justify-between items-center gap-4">
                  <span className="text-sm text-zinc-500">{item.day}</span>
                  <span className="text-sm text-zinc-300 font-medium tabular-nums">{item.time}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-zinc-800">
              <span className="inline-flex items-center gap-2 text-xs text-emerald-400 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400" style={{ animation: 'ping-soft 2s ease infinite' }} />
                Sedang Buka
              </span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-300 mb-5 border-accent inline-block pb-1">
              Kontak
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <MapPin size={14} className="text-amber-500 mt-0.5 shrink-0" />
                <span className="text-sm text-zinc-500 leading-relaxed group-hover:text-zinc-400 transition-colors duration-300">
                  Jl. Sudirman No. 88, Menteng,<br />Jakarta Pusat 10310
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={14} className="text-amber-500 shrink-0" />
                <a
                  href="tel:+628001234567"
                  className="text-sm text-zinc-500 hover:text-amber-400 transition-colors duration-300"
                >
                  +62 800 1234 567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} className="text-amber-500 shrink-0" />
                <a
                  href="mailto:halo@noblecut.id"
                  className="text-sm text-zinc-500 hover:text-amber-400 transition-colors duration-300"
                >
                  halo@noblecut.id
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-600">© 2024 NobleCut. Seluruh hak cipta dilindungi.</p>
          <div className="flex items-center gap-6 text-xs text-zinc-600">
            <a href="#" className="hover:text-zinc-400 transition-colors duration-300">Kebijakan Privasi</a>
            <span className="text-zinc-800">·</span>
            <a href="#" className="hover:text-zinc-400 transition-colors duration-300">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
