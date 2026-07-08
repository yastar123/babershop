import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

/**
 * Requires an active session AND user_metadata.role === 'admin'.
 * Any other authenticated account (e.g. a future customer login) is refused.
 */
export default function ProtectedRoute() {
  const { session, user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" aria-label="Memuat..." />
      </div>
    );
  }

  if (!session || !user) {
    return <Navigate to="/admin/login" replace />;
  }

  // Enforce admin role — reject any non-admin authenticated account
  if (user.user_metadata?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-red-400 font-bold text-sm mb-3">Akses Ditolak</p>
          <p className="text-zinc-500 text-xs mb-6">Akun ini tidak memiliki akses admin.</p>
          <button
            onClick={() => window.location.href = '/admin/login'}
            className="px-6 py-2.5 border border-zinc-700 text-zinc-400 text-xs font-bold tracking-widest uppercase hover:border-amber-500 hover:text-amber-500 transition-all"
          >
            Kembali ke Login
          </button>
        </div>
      </div>
    );
  }

  return <Outlet />;
}
