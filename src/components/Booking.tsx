import { useState } from 'react';
import { Calendar, Clock, User, Scissors, CheckCircle, Phone, Star, ChevronDown, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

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
  { icon: Calendar, title: 'Jadwal Fleksibel', desc: 'Buka 7 hari, pukul 09:00 – 20:00. Slot hari yang sama tersedia.' },
  { icon: User,     title: 'Pilih Barbermu',   desc: 'Pilih barber yang gayanya paling cocok dengan seleramu.' },
  { icon: Phone,    title: 'Pengingat Otomatis', desc: 'Notifikasi 24 jam & 1 jam sebelum sesi perawatanmu.' },
  { icon: Clock,    title: 'Tanpa Antri',       desc: 'Pesan online, datang tepat waktu. Tidak ada waktu terbuang.' },
];

const selectClass = 'w-full bg-zinc-900 border border-zinc-800 text-sm px-3 sm:px-4 py-3 sm:py-3.5 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 transition-all duration-300 text-white appearance-none';
const inputClass  = 'w-full bg-zinc-900 border border-zinc-800 text-white text-sm px-3 sm:px-4 py-3 sm:py-3.5 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 transition-all duration-300 placeholder:text-zinc-600';
const labelClass  = 'block text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500 mb-2';

export default function Booking() {
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [form, setForm] = useState({
    name: '', phone: '', service: '', barber: '', date: '', time: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveError('');
    const { error } = await supabase.from('bookings').insert({
      name: form.name,
      phone: form.phone,
      service: form.service,
      barber: form.barber || null,
      date: form.date,
      time: form.time,
      status: 'pending',
    });
    setSaving(false);
    if (error) {
      setSaveError('Gagal menyimpan reservasi. Coba lagi.');
    } else {
      setSubmitted(true);
    }
  };

  return (
    <section id="booking" className="py-20 sm:py-28 lg:py-32 bg-zinc-900 relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-amber-500/4 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-amber-500/3 blur-[100px] pointer-events-none rounded-full" />
      <div className="absolute left-0 top-0 h-full w-[2px] bg-gradient-to-b from-transparent via-amber-500/25 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-14 xl:gap-20 items-start">

          {/* ── Left info column ── */}
          <div>
            <div className="flex items-center gap-3 mb-5 sm:mb-6" data-reveal>
              <div className="h-px w-10 bg-amber-500 shrink-0" />
              <span className="text-amber-500 text-xs font-bold tracking-[0.35em] uppercase">Reservasi</span>
            </div>

            <h2 className="text-heading text-white mb-5 sm:mb-6" data-reveal data-delay="100">
              Pesan Kursimu<br />
              <span className="text-gradient">Hari Ini</span>
            </h2>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-8 sm:mb-10 max-w-md" data-reveal data-delay="150">
              Lewati antrian panjang. Pesan sesimu terlebih dahulu dan masuk
              seperti VIP. Pemesanan online hanya membutuhkan kurang dari 2 menit.
            </p>

            {/* Perks — 1 col mobile, 2 col sm+ */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 sm:mb-10" data-reveal data-delay="200">
              {perks.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group flex gap-3 sm:gap-4 items-start p-4 border border-zinc-800 bg-zinc-950/50 hover:border-amber-500/25 hover:bg-amber-500/3 transition-all duration-300"
                  >
                    <div className="mt-0.5 w-9 h-9 sm:w-10 sm:h-10 shrink-0 flex items-center justify-center bg-amber-500/8 border border-amber-500/15 group-hover:bg-amber-500/14 group-hover:border-amber-500/30 transition-all duration-300">
                      <Icon size={14} className="text-amber-500" />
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
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 p-4 border border-zinc-800 bg-zinc-950/50" data-reveal data-delay="250">
              <div className="flex items-center gap-1 shrink-0">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={12} className="fill-amber-500 text-amber-500" />
                ))}
              </div>
              <div className="h-4 w-px bg-zinc-700 hidden sm:block" />
              <p className="text-zinc-400 text-xs">
                <span className="text-white font-bold">4.9/5</span> rating dari{' '}
                <span className="text-white font-bold">2.400+</span> ulasan
              </p>
            </div>
          </div>

          {/* ── Form card ── */}
          <div
            className="bg-[#0d0d0d] border border-zinc-800 p-5 sm:p-7 lg:p-9 shadow-2xl shadow-black/60 relative"
            data-reveal
            data-delay="100"
          >
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-10 h-10 sm:w-12 sm:h-12 border-t-2 border-l-2 border-amber-500/40" />
            <div className="absolute bottom-0 right-0 w-10 h-10 sm:w-12 sm:h-12 border-b-2 border-r-2 border-amber-500/40" />

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 sm:py-16 text-center gap-4 sm:gap-5">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                  <CheckCircle size={32} className="text-amber-500 sm:hidden" />
                  <CheckCircle size={36} className="text-amber-500 hidden sm:block" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-white mb-2.5">Booking Dikonfirmasi!</h3>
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
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                {saveError && (
                  <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-red-400 text-xs px-4 py-3">
                    <AlertCircle size={13} className="shrink-0" />
                    {saveError}
                  </div>
                )}
                {/* Form header */}
                <div className="flex items-center gap-3 pb-5 sm:pb-6 border-b border-zinc-800">
                  <div className="w-8 h-8 bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
                    <Scissors size={13} className="text-amber-500" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Buat Janji Temu</h3>
                    <p className="text-xs text-zinc-600 mt-0.5">Isi formulir di bawah ini</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Nama Lengkap</label>
                    <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="Nama lengkapmu" className={inputClass} />
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelClass}>Nomor Telepon</label>
                    <input type="tel" name="phone" required value={form.phone} onChange={handleChange} placeholder="+62 8xx xxxx xxxx" className={inputClass} />
                  </div>

                  <div className="relative">
                    <label className={labelClass}>Layanan</label>
                    <select name="service" required value={form.service} onChange={handleChange} className={selectClass}>
                      <option value="">Pilih layanan</option>
                      {services.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <ChevronDown size={13} className="absolute right-3 sm:right-4 bottom-3.5 sm:bottom-4 text-zinc-500 pointer-events-none" />
                  </div>

                  <div className="relative">
                    <label className={labelClass}>Barber</label>
                    <select name="barber" value={form.barber} onChange={handleChange} className={selectClass}>
                      <option value="">Barber mana saja</option>
                      {barbers.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                    <ChevronDown size={13} className="absolute right-3 sm:right-4 bottom-3.5 sm:bottom-4 text-zinc-500 pointer-events-none" />
                  </div>

                  <div>
                    <label className={labelClass}>Tanggal</label>
                    <input type="date" name="date" required value={form.date} onChange={handleChange} className={inputClass} />
                  </div>

                  <div className="relative">
                    <label className={labelClass}>Waktu</label>
                    <select name="time" required value={form.time} onChange={handleChange} className={selectClass}>
                      <option value="">Pilih waktu</option>
                      {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                    <ChevronDown size={13} className="absolute right-3 sm:right-4 bottom-3.5 sm:bottom-4 text-zinc-500 pointer-events-none" />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="btn-shimmer w-full py-3.5 sm:py-4 bg-amber-500 text-zinc-950 font-black text-xs sm:text-sm tracking-widest uppercase hover:bg-amber-400 hover:shadow-[0_12px_40px_rgba(245,158,11,0.35)] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {saving ? 'Menyimpan...' : 'Konfirmasi Pemesanan'}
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
