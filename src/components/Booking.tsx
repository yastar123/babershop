import { useState } from 'react';
import { Calendar, Clock, User, Scissors, CheckCircle, Phone } from 'lucide-react';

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
    desc: 'Buka 7 hari seminggu, pukul 09:00 hingga 20:00. Slot hari yang sama tersedia.',
  },
  {
    icon: User,
    title: 'Pilih Barbermu',
    desc: 'Pilih barber yang gayanya paling cocok dengan selera dan kebutuhan kamu.',
  },
  {
    icon: Phone,
    title: 'Pengingat Otomatis',
    desc: 'Kami akan mengirim pengingat 24 jam dan 1 jam sebelum sesi perawatanmu.',
  },
  {
    icon: Clock,
    title: 'Tanpa Antri Lama',
    desc: 'Pesan online, datang tepat waktu. Tidak ada waktu yang terbuang sia-sia.',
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
    <section id="booking" className="py-28 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-12 bg-amber-500" />
              <span className="text-amber-500 text-xs font-bold tracking-[0.3em] uppercase">
                Reservasi
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black leading-tight mb-6">
              Pesan Kursimu
              <br />
              <span className="text-amber-500">Hari Ini</span>
            </h2>
            <p className="text-zinc-400 text-sm leading-relaxed mb-10 max-w-md">
              Lewati antrian panjang. Pesan sesimu terlebih dahulu dan masuk
              seperti VIP. Pemesanan online kami hanya membutuhkan kurang dari 2 menit.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {perks.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex gap-4 items-start p-4 border border-zinc-800 hover:border-amber-500/30 hover:bg-amber-500/3 transition-all duration-300 group"
                  >
                    <div className="mt-0.5 w-10 h-10 shrink-0 flex items-center justify-center bg-amber-500/10 border border-amber-500/25 group-hover:bg-amber-500/15 transition-colors duration-300">
                      <Icon size={16} className="text-amber-500" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white mb-1">
                        {item.title}
                      </div>
                      <div className="text-xs text-zinc-500 leading-relaxed">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 p-8 shadow-2xl shadow-black/30">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-14 text-center gap-5">
                <div className="w-20 h-20 bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                  <CheckCircle size={40} className="text-amber-500" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white mb-2">Booking Dikonfirmasi!</h3>
                  <p className="text-zinc-400 text-sm max-w-xs leading-relaxed">
                    Sesimu telah dipesan. Kami akan menghubungimu untuk
                    mengkonfirmasi detail janji temumu segera.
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
                <div className="flex items-center gap-3 pb-5 border-b border-zinc-800 mb-2">
                  <div className="w-8 h-8 bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                    <Scissors size={14} className="text-amber-500" />
                  </div>
                  <h3 className="text-base font-bold text-white tracking-wide">
                    Buat Janji Temu
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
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

                  <div className="col-span-2">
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
                        <option key={s} value={s}>
                          {s}
                        </option>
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
                        <option key={b} value={b}>
                          {b}
                        </option>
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
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 py-4 bg-amber-500 text-zinc-950 font-black text-sm tracking-widest uppercase hover:bg-amber-400 hover:shadow-lg hover:shadow-amber-500/25 transition-all duration-300"
                >
                  Konfirmasi Pemesanan
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
