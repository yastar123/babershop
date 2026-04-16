import { useState } from 'react';
import { Calendar, Clock, User, Scissors, CheckCircle, Phone, Star } from 'lucide-react';

const services = [
  'Signature Haircut',
  'Beard Sculpting',
  'Hot Towel Shave',
  'Full Grooming Package',
];

const barbers = ['Ahmad Fauzi', 'Rizky Pratama', 'Daffa Ramadhan', 'Budi Setiawan'];

const timeSlots = [
  '09:00', '09:45', '10:30', '11:15',
  '13:00', '13:45', '14:30', '15:15',
  '16:00', '16:45', '17:30', '18:15',
];

const perks = [
  {
    icon: Calendar,
    title: 'Jadwal Fleksibel',
    desc: 'Buka 7 hari seminggu, pukul 09:00 – 20:00. Slot hari yang sama tersedia.',
  },
  {
    icon: User,
    title: 'Pilih Barbermu',
    desc: 'Pilih barber yang gayanya paling cocok dengan seleramu.',
  },
  {
    icon: Phone,
    title: 'Pengingat Otomatis',
    desc: 'Notifikasi pengingat 24 jam dan 1 jam sebelum sesi perawatanmu.',
  },
  {
    icon: Clock,
    title: 'Tanpa Antri Panjang',
    desc: 'Pesan online, datang tepat waktu. Tidak ada waktu yang terbuang.',
  },
];

export default function Booking() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: '',
    barber: '',
    date: '',
    time: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="booking" className="py-24 sm:py-32 bg-zinc-950 relative overflow-hidden">
      {/* Decorative amber glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-start">

          {/* Left info */}
          <div>
            <div className="flex items-center gap-3 mb-6" data-reveal>
              <div className="h-px w-12 bg-amber-500" />
              <span className="text-amber-500 text-xs font-bold tracking-[0.3em] uppercase">
                Reservasi
              </span>
            </div>

            <h2 className="text-heading text-white mb-6" data-reveal data-delay="100">
              Pesan Kursimu<br />
              <span className="text-gradient">Hari Ini</span>
            </h2>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-10 max-w-md" data-reveal data-delay="150">
              Lewati antrian panjang. Pesan sesimu terlebih dahulu dan masuk
              seperti VIP. Pemesanan online kami hanya membutuhkan kurang dari 2 menit.
            </p>

            {/* Perks grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10" data-reveal data-delay="200">
              {perks.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group flex gap-4 items-start p-4 border border-zinc-800 hover:border-amber-500/30 hover:bg-amber-500/3 transition-all duration-300"
                  >
                    <div className="mt-0.5 w-10 h-10 shrink-0 flex items-center justify-center bg-amber-500/10 border border-amber-500/20 group-hover:bg-amber-500/15 group-hover:border-amber-500/35 transition-all duration-300">
                      <Icon size={16} className="text-amber-500" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white mb-1">{item.title}</div>
                      <div className="text-xs text-zinc-500 leading-relaxed">{item.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Rating strip */}
            <div className="flex items-center gap-4 p-4 border border-zinc-800 bg-zinc-900/50" data-reveal data-delay="250">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className="fill-amber-500 text-amber-500" />
                ))}
              </div>
              <div className="h-4 w-px bg-zinc-700" />
              <p className="text-zinc-400 text-xs">
                <span className="text-white font-bold">4.9/5</span> rating dari{' '}
                <span className="text-white font-bold">2.400+</span> ulasan pelanggan
              </p>
            </div>
          </div>

          {/* Form card */}
          <div
            className="bg-zinc-900 border border-zinc-800 p-7 sm:p-9 shadow-2xl shadow-black/40"
            data-reveal="right"
            data-delay="100"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-14 text-center gap-5">
                <div className="w-20 h-20 bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                  <CheckCircle size={38} className="text-amber-500" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white mb-2.5">Booking Dikonfirmasi!</h3>
                  <p className="text-zinc-400 text-sm max-w-xs leading-relaxed">
                    Sesimu telah berhasil dipesan. Kami akan segera menghubungimu
                    untuk mengkonfirmasi detail janji temu.
                  </p>
                </div>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-8 py-3 border border-zinc-700 text-zinc-400 text-xs font-bold tracking-widest uppercase hover:border-amber-500 hover:text-amber-500 hover:bg-amber-500/5 transition-all duration-300"
                >
                  Pesan Lagi
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Form header */}
                <div className="flex items-center gap-3 pb-6 border-b border-zinc-800 mb-1">
                  <div className="w-8 h-8 bg-amber-500/10 border border-amber-500/25 flex items-center justify-center shrink-0">
                    <Scissors size={14} className="text-amber-500" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Buat Janji Temu</h3>
                    <p className="text-xs text-zinc-600 mt-0.5">Isi formulir di bawah ini</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold tracking-widest uppercase text-zinc-500 mb-2">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Nama lengkapmu"
                      className="w-full bg-zinc-800 border border-zinc-700 text-white text-sm px-4 py-3 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 transition-all duration-300 placeholder:text-zinc-600"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold tracking-widest uppercase text-zinc-500 mb-2">
                      Nomor Telepon
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+62 8xx xxxx xxxx"
                      className="w-full bg-zinc-800 border border-zinc-700 text-white text-sm px-4 py-3 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 transition-all duration-300 placeholder:text-zinc-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold tracking-widest uppercase text-zinc-500 mb-2">
                      Layanan
                    </label>
                    <select
                      name="service"
                      required
                      value={form.service}
                      onChange={handleChange}
                      className="w-full bg-zinc-800 border border-zinc-700 text-sm px-4 py-3 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 transition-all duration-300 text-white"
                    >
                      <option value="">Pilih layanan</option>
                      {services.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold tracking-widest uppercase text-zinc-500 mb-2">
                      Barber
                    </label>
                    <select
                      name="barber"
                      value={form.barber}
                      onChange={handleChange}
                      className="w-full bg-zinc-800 border border-zinc-700 text-sm px-4 py-3 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 transition-all duration-300 text-white"
                    >
                      <option value="">Barber mana saja</option>
                      {barbers.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold tracking-widest uppercase text-zinc-500 mb-2">
                      Tanggal
                    </label>
                    <input
                      type="date"
                      name="date"
                      required
                      value={form.date}
                      onChange={handleChange}
                      className="w-full bg-zinc-800 border border-zinc-700 text-white text-sm px-4 py-3 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 transition-all duration-300"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold tracking-widest uppercase text-zinc-500 mb-2">
                      Waktu
                    </label>
                    <select
                      name="time"
                      required
                      value={form.time}
                      onChange={handleChange}
                      className="w-full bg-zinc-800 border border-zinc-700 text-sm px-4 py-3 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 transition-all duration-300 text-white"
                    >
                      <option value="">Pilih waktu</option>
                      {timeSlots.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-shimmer w-full mt-2 py-4 bg-amber-500 text-zinc-950 font-black text-sm tracking-widest uppercase hover:bg-amber-400 hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-300"
                >
                  Konfirmasi Pemesanan
                </button>

                <p className="text-center text-xs text-zinc-600">
                  Tidak ada biaya pembatalan untuk perubahan 24 jam sebelumnya
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
