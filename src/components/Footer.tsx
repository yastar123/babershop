import { Scissors, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-900 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 bg-amber-500 flex items-center justify-center">
                <Scissors size={18} className="text-zinc-950 rotate-45" />
              </div>
              <span className="text-xl font-bold tracking-wider uppercase">
                Noble<span className="text-amber-500">Cut</span>
              </span>
            </a>
            <p className="text-zinc-500 text-sm leading-relaxed mb-6">
              Jakarta's premier destination for classic barbering and modern
              grooming. Where every man leaves looking his best.
            </p>
            <div className="flex items-center gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 border border-zinc-700 flex items-center justify-center text-zinc-500 hover:border-amber-500 hover:text-amber-500 transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-300 mb-5">
              Services
            </h4>
            <ul className="space-y-3">
              {[
                'Signature Haircut',
                'Beard Sculpting',
                'Hot Towel Shave',
                'Full Grooming Package',
                'Scalp Treatment',
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    className="text-sm text-zinc-500 hover:text-amber-400 transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-300 mb-5">
              Hours
            </h4>
            <ul className="space-y-3">
              {[
                { day: 'Mon – Fri', hours: '09:00 – 20:00' },
                { day: 'Saturday', hours: '09:00 – 18:00' },
                { day: 'Sunday', hours: '10:00 – 16:00' },
              ].map((item) => (
                <li key={item.day} className="flex justify-between gap-4">
                  <span className="text-sm text-zinc-500">{item.day}</span>
                  <span className="text-sm text-zinc-300">{item.hours}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 pt-5 border-t border-zinc-800">
              <span className="inline-flex items-center gap-2 text-xs text-emerald-400 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Open Now
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-zinc-300 mb-5">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-amber-500 mt-0.5 shrink-0" />
                <span className="text-sm text-zinc-500">
                  Jl. Sudirman No. 88, Menteng, Jakarta Pusat 10310
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-amber-500 shrink-0" />
                <a
                  href="tel:+628001234567"
                  className="text-sm text-zinc-500 hover:text-amber-400 transition-colors"
                >
                  +62 800 1234 567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-amber-500 shrink-0" />
                <a
                  href="mailto:hello@noblecut.id"
                  className="text-sm text-zinc-500 hover:text-amber-400 transition-colors"
                >
                  hello@noblecut.id
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-600">
          <p>2024 NobleCut. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-zinc-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-zinc-400 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
