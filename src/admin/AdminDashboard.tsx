import { useEffect, useState } from 'react';
import { CalendarDays, Clock, CheckCircle, XCircle, TrendingUp, RefreshCw, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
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

interface Stats { total: number; today: number; pending: number; confirmed: number; }
interface StatError { total?: string; today?: string; pending?: string; confirmed?: string; }

/** Returns today's date in Jakarta time (WIB, UTC+7) as YYYY-MM-DD */
function getJakartaToday(): string {
  return new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Jakarta' });
}

export default function AdminDashboard() {
  const [stats, setStats]       = useState<Stats>({ total: 0, today: 0, pending: 0, confirmed: 0 });
  const [statErrors, setStatErrors] = useState<StatError>({});
  const [recent, setRecent]     = useState<Booking[]>([]);
  const [loading, setLoading]   = useState(true);
  const [recentError, setRecentError] = useState('');

  const fetchData = async () => {
    setLoading(true);
    setStatErrors({});
    setRecentError('');

    const today = getJakartaToday();

    // Run all queries in parallel
    const [totalRes, todayRes, pendingRes, confirmedRes, recentRes] = await Promise.all([
      supabase.from('bookings').select('*', { count: 'exact', head: true }),
      supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('date', today),
      supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
      supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('status', 'confirmed'),
      supabase.from('bookings').select('*').order('created_at', { ascending: false }).limit(8),
    ]);

    // Handle each result individually so partial failures are surfaced
    const errors: StatError = {};
    if (totalRes.error)     errors.total     = 'Gagal memuat';
    if (todayRes.error)     errors.today     = 'Gagal memuat';
    if (pendingRes.error)   errors.pending   = 'Gagal memuat';
    if (confirmedRes.error) errors.confirmed = 'Gagal memuat';
    setStatErrors(errors);

    setStats({
      total:     totalRes.count     ?? 0,
      today:     todayRes.count     ?? 0,
      pending:   pendingRes.count   ?? 0,
      confirmed: confirmedRes.count ?? 0,
    });

    if (recentRes.error) {
      setRecentError(`Gagal memuat reservasi terbaru: ${recentRes.error.message}`);
    } else {
      setRecent(recentRes.data ?? []);
    }

    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  const statCards = [
    { key: 'total',     label: 'Total Reservasi', value: stats.total,     icon: TrendingUp,   color: 'text-amber-400',   bg: 'bg-amber-500/10  border-amber-500/20'   },
    { key: 'today',     label: 'Hari Ini (WIB)',  value: stats.today,     icon: CalendarDays, color: 'text-blue-400',    bg: 'bg-blue-500/10   border-blue-500/20'    },
    { key: 'pending',   label: 'Menunggu',         value: stats.pending,   icon: Clock,        color: 'text-yellow-400',  bg: 'bg-yellow-500/10 border-yellow-500/20'  },
    { key: 'confirmed', label: 'Dikonfirmasi',     value: stats.confirmed, icon: CheckCircle,  color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
  ] as const;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-white">Dashboard</h1>
          <p className="text-zinc-500 text-sm mt-1">Selamat datang di panel admin NobleCut</p>
        </div>
        <button
          onClick={fetchData}
          disabled={loading}
          aria-label="Refresh data dashboard"
          className="flex items-center gap-2 px-4 py-2 border border-zinc-700 text-zinc-400 text-xs font-bold tracking-widest uppercase hover:border-amber-500 hover:text-amber-500 transition-all duration-200 disabled:opacity-40"
        >
          <RefreshCw size={13} className={loading ? 'animate-spin' : ''} aria-hidden="true" />
          Refresh
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map(({ key, label, value, icon: Icon, color, bg }) => (
          <div key={key} className="bg-[#0d0d0d] border border-zinc-800 p-5">
            <div className={`w-10 h-10 flex items-center justify-center border ${bg} mb-4`}>
              <Icon size={18} className={color} aria-hidden="true" />
            </div>
            {statErrors[key] ? (
              <div className="flex items-center gap-1.5 text-red-400 text-xs mb-1">
                <AlertTriangle size={12} aria-hidden="true" />
                {statErrors[key]}
              </div>
            ) : (
              <div className="text-3xl font-black text-white mb-1">
                {loading ? <span className="text-zinc-700">—</span> : value}
              </div>
            )}
            <div className="text-xs text-zinc-500 font-medium">{label}</div>
          </div>
        ))}
      </div>

      {/* Recent bookings */}
      <div className="bg-[#0d0d0d] border border-zinc-800">
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800">
          <h2 className="text-sm font-bold text-white">Reservasi Terbaru</h2>
          <Link
            to="/admin/bookings"
            className="text-xs text-amber-500 hover:text-amber-400 font-medium transition-colors"
          >
            Lihat semua →
          </Link>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-7 h-7 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" aria-label="Memuat..." />
          </div>
        ) : recentError ? (
          <div className="flex items-center gap-2 text-red-400 text-sm px-6 py-10">
            <AlertTriangle size={16} aria-hidden="true" />
            {recentError}
          </div>
        ) : recent.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-zinc-600">
            <XCircle size={32} className="mb-3 opacity-40" aria-hidden="true" />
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
