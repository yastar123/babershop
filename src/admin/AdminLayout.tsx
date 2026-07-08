import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Scissors, LayoutDashboard, CalendarDays, LogOut, Menu, X, ExternalLink } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const navItems = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/bookings',  icon: CalendarDays,    label: 'Reservasi'  },
];

export default function AdminLayout() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate('/admin/login');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6 border-b border-zinc-800">
        <div className="w-8 h-8 bg-amber-500 flex items-center justify-center shrink-0">
          <Scissors size={14} className="text-zinc-950" />
        </div>
        <span className="text-white font-black text-base tracking-[0.15em] uppercase">
          Noble<span className="text-amber-500">Cut</span>
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 py-6 space-y-1" aria-label="Admin navigation">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60 border border-transparent'
              }`
            }
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}

        <div className="pt-2 border-t border-zinc-800 mt-4">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-zinc-400 hover:text-white hover:bg-zinc-800/60 border border-transparent transition-all duration-200"
          >
            <ExternalLink size={16} />
            Lihat Website
          </a>
        </div>
      </nav>

      {/* User */}
      <div className="px-4 py-5 border-t border-zinc-800">
        <div className="flex items-center gap-3 px-3 py-2 mb-2">
          <div className="w-8 h-8 bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0">
            <span className="text-amber-500 text-xs font-bold">
              {user?.email?.[0]?.toUpperCase() ?? 'A'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-xs font-bold truncate">
              {user?.user_metadata?.name ?? 'Admin'}
            </p>
            <p className="text-zinc-500 text-[10px] truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-zinc-400 hover:text-red-400 hover:bg-red-500/5 border border-transparent transition-all duration-200"
        >
          <LogOut size={16} />
          Keluar
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-60 bg-[#0a0a0a] border-r border-zinc-800 flex-col fixed inset-y-0 left-0 z-40">
        <SidebarContent />
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/70 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <aside className={`fixed inset-y-0 left-0 w-64 bg-[#0a0a0a] border-r border-zinc-800 flex flex-col z-50 lg:hidden transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <SidebarContent />
      </aside>

      {/* Main area */}
      <div className="flex-1 lg:ml-60 flex flex-col">
        {/* Mobile top bar */}
        <header className="lg:hidden flex items-center justify-between px-5 py-4 border-b border-zinc-800 bg-[#0a0a0a]">
          <button
            onClick={() => setSidebarOpen(true)}
            aria-label="Buka menu navigasi"
            className="text-zinc-400 hover:text-white transition-colors"
          >
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-amber-500 flex items-center justify-center">
              <Scissors size={11} className="text-zinc-950" />
            </div>
            <span className="text-white font-black text-sm tracking-widest uppercase">
              Noble<span className="text-amber-500">Cut</span>
            </span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className={`text-zinc-400 hover:text-white transition-colors ${sidebarOpen ? '' : 'invisible'}`}
            aria-label="Tutup menu"
          >
            <X size={20} />
          </button>
        </header>

        {/* Page content */}
        <main className="flex-1 p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
