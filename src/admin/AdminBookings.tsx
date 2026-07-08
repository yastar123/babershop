import { useEffect, useState } from 'react';
import { Search, RefreshCw, ChevronDown, Trash2, Check, CheckCheck, XCircle } from 'lucide-react';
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

const ALL_STATUSES: (BookingStatus | 'all')[] = ['all', 'pending', 'confirmed', 'completed', 'cancelled'];

export default function AdminBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<BookingStatus | 'all'>('all');
  const [search, setSearch] = useState('');
  const [updating, setUpdating] = useState<string | null>(null);

  const [fetchError, setFetchError] = useState('');

  const fetchBookings = async () => {
    setLoading(true);
    setFetchError('');
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .order('date', { ascending: false })
      .order('time', { ascending: true });
    if (error) {
      setFetchError(`Gagal memuat data: ${error.message}`);
    } else {
      setBookings(data ?? []);
    }
    setLoading(false);
  };

  useEffect(() => { fetchBookings(); }, []);

  const updateStatus = async (id: string, status: BookingStatus) => {
    setUpdating(id);
    await supabase.from('bookings').update({ status }).eq('id', id);
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
    setUpdating(null);
  };

  const deleteBooking = async (id: string) => {
    if (!window.confirm('Hapus reservasi ini?')) return;
    setUpdating(id);
    await supabase.from('bookings').delete().eq('id', id);
    setBookings(prev => prev.filter(b => b.id !== id));
    setUpdating(null);
  };

  const filtered = bookings.filter(b => {
    const matchStatus = filter === 'all' || b.status === filter;
    const q = search.toLowerCase();
    const matchSearch = !q ||
      b.name.toLowerCase().includes(q) ||
      b.phone.includes(q) ||
      b.service.toLowerCase().includes(q) ||
      (b.barber?.toLowerCase().includes(q) ?? false);
    return matchStatus && matchSearch;
  });

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-white">Reservasi</h1>
          <p className="text-zinc-500 text-sm mt-1">Kelola semua pemesanan NobleCut</p>
        </div>
        <button
          onClick={fetchBookings}
          disabled={loading}
          aria-label="Refresh data reservasi"
          className="flex items-center gap-2 px-4 py-2 border border-zinc-700 text-zinc-400 text-xs font-bold tracking-widest uppercase hover:border-amber-500 hover:text-amber-500 transition-all duration-200 disabled:opacity-40"
        >
          <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* Fetch error */}
      {fetchError && (
        <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 mb-6">
          <XCircle size={14} aria-hidden="true" className="shrink-0" />
          {fetchError}
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
          <input
            type="search"
            placeholder="Cari nama, telepon, layanan..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            aria-label="Cari reservasi"
            className="w-full bg-zinc-900 border border-zinc-800 text-white text-sm pl-10 pr-4 py-2.5 focus:outline-none focus:border-amber-500 transition-all placeholder:text-zinc-600"
          />
        </div>

        {/* Status filter */}
        <div className="relative">
          <select
            value={filter}
            onChange={e => setFilter(e.target.value as BookingStatus | 'all')}
            aria-label="Filter status reservasi"
            className="appearance-none bg-zinc-900 border border-zinc-800 text-white text-sm px-4 py-2.5 pr-9 focus:outline-none focus:border-amber-500 transition-all"
          >
            {ALL_STATUSES.map(s => (
              <option key={s} value={s}>
                {s === 'all' ? 'Semua Status' : STATUS_LABEL[s as BookingStatus]}
              </option>
            ))}
          </select>
          <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
        </div>
      </div>

      {/* Count */}
      <p className="text-xs text-zinc-500 mb-4">
        Menampilkan <span className="text-white font-bold">{filtered.length}</span> dari {bookings.length} reservasi
      </p>

      {/* Table */}
      <div className="bg-[#0d0d0d] border border-zinc-800">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-7 h-7 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-zinc-600">
            <XCircle size={32} className="mb-3 opacity-40" />
            <p className="text-sm">Tidak ada data reservasi</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[800px]">
              <thead>
                <tr className="border-b border-zinc-800">
                  {['Nama', 'Telepon', 'Layanan', 'Barber', 'Tanggal', 'Waktu', 'Status', 'Aksi'].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-[10px] font-bold tracking-[0.15em] uppercase text-zinc-500 whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((b) => {
                  const busy = updating === b.id;
                  return (
                    <tr key={b.id} className="border-b border-zinc-800/50 hover:bg-zinc-800/20 transition-colors">
                      <td className="px-5 py-4 text-white font-medium whitespace-nowrap">{b.name}</td>
                      <td className="px-5 py-4 text-zinc-400 whitespace-nowrap">{b.phone}</td>
                      <td className="px-5 py-4 text-zinc-400 whitespace-nowrap">{b.service}</td>
                      <td className="px-5 py-4 text-zinc-400 whitespace-nowrap">{b.barber || '—'}</td>
                      <td className="px-5 py-4 text-zinc-400 whitespace-nowrap">{b.date}</td>
                      <td className="px-5 py-4 text-zinc-400 whitespace-nowrap">{b.time}</td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase border ${STATUS_COLOR[b.status]}`}>
                          {STATUS_LABEL[b.status]}
                        </span>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-1">
                          {b.status === 'pending' && (
                            <button
                              onClick={() => updateStatus(b.id, 'confirmed')}
                              disabled={busy}
                              title="Konfirmasi"
                              aria-label={`Konfirmasi reservasi ${b.name}`}
                              className="w-7 h-7 flex items-center justify-center border border-blue-500/30 text-blue-400 hover:bg-blue-500/10 transition-all disabled:opacity-40"
                            >
                              <Check size={12} />
                            </button>
                          )}
                          {b.status === 'confirmed' && (
                            <button
                              onClick={() => updateStatus(b.id, 'completed')}
                              disabled={busy}
                              title="Tandai Selesai"
                              aria-label={`Tandai selesai reservasi ${b.name}`}
                              className="w-7 h-7 flex items-center justify-center border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 transition-all disabled:opacity-40"
                            >
                              <CheckCheck size={12} />
                            </button>
                          )}
                          {(b.status === 'pending' || b.status === 'confirmed') && (
                            <button
                              onClick={() => updateStatus(b.id, 'cancelled')}
                              disabled={busy}
                              title="Batalkan"
                              aria-label={`Batalkan reservasi ${b.name}`}
                              className="w-7 h-7 flex items-center justify-center border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all disabled:opacity-40"
                            >
                              <XCircle size={12} />
                            </button>
                          )}
                          <button
                            onClick={() => deleteBooking(b.id)}
                            disabled={busy}
                            title="Hapus"
                            aria-label={`Hapus reservasi ${b.name}`}
                            className="w-7 h-7 flex items-center justify-center border border-zinc-700 text-zinc-500 hover:border-red-500/40 hover:text-red-400 hover:bg-red-500/5 transition-all disabled:opacity-40"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
