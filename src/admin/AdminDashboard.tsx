import { useEffect, useState } from 'react';
import { CalendarDays, Clock, CheckCircle, XCircle, TrendingUp, RefreshCw } from 'lucide-react';
import { supabase, Booking, BookingStatus } from '../lib/supabase';

const STATUS_LABEL: Record<BookingStatus, string> = {
  pending:   'Menunggu',
  confirmed: 'Dikonfirmasi',
  completed: 'Selesai',
  cancelled: 'Dibatalkan',
};

const STATUS_COLOR: Record<BookingStatus, string> = {
  pending:   'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  confirmed: 'bg-blue-500/10  text-blue-400  border-blue-500/20',
  completed: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  cancelled: 'bg-red-500/10  text-red-400  border-red-500/20',
};

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('bookings')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);
    setBookings(data ?? []);
    setLoading(false);
  };

  useEffect(() => { fetchBookings(); }, []);

  const today = new Date().toISOString().slice(0, 10);
  const todayCount   = bookings.filter(b => b.date === today).length;
  const pendingCount = bookings.filter(b => b.status === 'pending').length;
  const confirmedCount = bookings.filter(b => b.status === 'confirmed').length;
  const totalCount   = bookings.length;

  const stats = [
    { label: 'Total Reservasi', value: totalCount, icon: TrendingUp,   color: 'text-amber-400',  bg: 'bg-amber-500/10  border-amber-500/20'  },
    { label: 'Hari Ini',        value: todayCount,  icon: CalendarDays, color: 'text-blue-400',   bg: 'bg-blue-500/10   border-blue-500/20'   },
    { label: 'Menunggu',        value: pendingCount, icon: Clock,       color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20' },
    { label: 'Dikonfirmasi',    value: confirmedCount, icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
  ];

  const recent = bookings.slice(0, 8);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-white">Dashboard</h1>
          <p className="text-zinc-500 text-sm mt-1">Selamat datang di panel admin NobleCut</p>
        </div>
        <button
          onClick={fetchBookings}
          disabled={loading}
          aria-label="Refresh data"
          className="flex items-center gap-2 px-4 py-2 border border-zinc-700 text-zinc-400 text-xs font-bold tracking-widest uppercase hover:border-amber-500 hover:text-amber-500 transition-all duration-200 disabled:opacity-40"
        >
          <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="bg-[#0d0d0d] border border-zinc-800 p-5">
            <div className={`w-10 h-10 flex items-center justify-center border ${bg} mb-4`}>
              <Icon size={18} className={color} />
            </div>
            <div className="text-3xl font-black text-white mb-1">
              {loading ? <span className="text-zinc-700">—</span> : value}
            </div>
            <div className="text-xs text-zinc-500 font-medium">{label}</div>
          </div>
        ))}
      </div>

      {/* Recent bookings */}
      <div className="bg-[#0d0d0d] border border-zinc-800">
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800">
          <h2 className="text-sm font-bold text-white">Reservasi Terbaru</h2>
          <a href="/admin/bookings" className="text-xs text-amber-500 hover:text-amber-400 font-medium transition-colors">
            Lihat semua →
          </a>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-7 h-7 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : recent.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-zinc-600">
            <XCircle size={32} className="mb-3 opacity-40" />
            <p className="text-sm">Belum ada reservasi</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-800">
                  {['Nama', 'Layanan', 'Barber', 'Tanggal', 'Waktu', 'Status'].map(h => (
                    <th key={h} className="text-left px-6 py-3 text-[10px] font-bold tracking-[0.15em] uppercase text-zinc-500">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recent.map((b) => (
                  <tr key={b.id} className="border-b border-zinc-800/50 hover:bg-zinc-800/20 transition-colors">
                    <td className="px-6 py-4 text-white font-medium">{b.name}</td>
                    <td className="px-6 py-4 text-zinc-400">{b.service}</td>
                    <td className="px-6 py-4 text-zinc-400">{b.barber || '—'}</td>
                    <td className="px-6 py-4 text-zinc-400">{b.date}</td>
                    <td className="px-6 py-4 text-zinc-400">{b.time}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase border ${STATUS_COLOR[b.status]}`}>
                        {STATUS_LABEL[b.status]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
