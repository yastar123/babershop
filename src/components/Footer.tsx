import { Scissors, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-900 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2.5 mb-5 group">
              <div className="w-9 h-9 bg-amber-500 flex items-center justify-center group-hover:bg-amber-400 transition-colors duration-300">
                <Scissors size={18} className="text-zinc-950 rotate-45" />
              </div>
              <span className="text-xl font-bold tracking-wider uppercase">
                Noble<span className="text-amber-500">Cut</span>
              </span>
            </a>
            <p className="text-zinc-500 text-sm leading-relaxed mb-6">
              Destinasi utama Jakarta untuk barbering klasik dan grooming modern.
              Di mana setiap pria pergi dengan tampilan terbaiknya.
            </p>
            <div className="flex items-center gap-3">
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

          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-300 mb-5">
              Layanan
            </h4>
            <ul className="space-y-3">
              {[
                'Signature Haircut',
                'Beard Sculpting',
                'Hot Towel Shave',
                'Full Grooming Package',
                'Perawatan Kulit Kepala',
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    className="text-sm text-zinc-500 hover:text-amber-400 transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-amber-500 transition-all duration-300" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-300 mb-5">
              Jam Buka
            </h4>
            <ul className="space-y-3">
              {[
                { day: 'Sen – Jum', hours: '09:00 – 20:00' },
                { day: 'Sabtu', hours: '09:00 – 18:00' },
                { day: 'Minggu', hours: '10:00 – 16:00' },
              ].map((item) => (
                <li key={item.day} className="flex justify-between gap-4">
                  <span className="text-sm text-zinc-500">{item.day}</span>
                  <span className="text-sm text-zinc-300 font-medium">{item.hours}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 pt-5 border-t border-zinc-800">
              <span className="inline-flex items-center gap-2 text-xs text-emerald-400 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Sedang Buka
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-300 mb-5">
              Kontak
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-amber-500 mt-0.5 shrink-0" />
                <span className="text-sm text-zinc-500 leading-relaxed">
                  Jl. Sudirman No. 88, Menteng, Jakarta Pusat 10310
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-amber-500 shrink-0" />
                <a
                  href="tel:+628001234567"
                  className="text-sm text-zinc-500 hover:text-amber-400 transition-colors duration-300"
                >
                  +62 800 1234 567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-amber-500 shrink-0" />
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

        <div className="mt-14 pt-6 border-t border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-600">
          <p>© 2024 NobleCut. Seluruh hak cipta dilindungi.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-zinc-400 transition-colors duration-300">
              Kebijakan Privasi
            </a>
            <a href="#" className="hover:text-zinc-400 transition-colors duration-300">
              Syarat & Ketentuan
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
