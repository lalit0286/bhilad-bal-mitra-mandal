'use client';
import { useState } from 'react';
import { LayoutDashboard, IndianRupee, CalendarDays, Utensils, Flag, CheckSquare, Menu, X, Sparkles, LogOut, ChevronDown } from 'lucide-react';
import { AuthUser } from '../lib/supabase';

const NAV = [
  { id: 'dashboard',  label: 'Dashboard',        icon: LayoutDashboard, sub: 'Overview' },
  { id: 'collection', label: 'Collection List',   icon: IndianRupee,     sub: 'Amit – D2D & Companies' },
  { id: 'daily',      label: 'Daily Collection',  icon: CalendarDays,    sub: 'Day-wise tracking' },
  { id: 'mahaprasad', label: 'Mahaprasad Donors', icon: Utensils,        sub: 'Items & contributions' },
  { id: 'banners',    label: 'Banners 2025',      icon: Flag,            sub: 'Placement tracker' },
  { id: 'tasks',      label: 'Tasks & Teams',     icon: CheckSquare,     sub: 'Assign & track' },
];

interface Props { active: string; onChange: (id: string) => void; user: AuthUser; onLogout: () => void; }

function NavContent({ active, onChange, user, onLogout, onClose }: Props & { onClose?: () => void }) {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const initials = (user.name || user.email).slice(0, 2).toUpperCase();

  return (
    <div className="flex flex-col h-full">
      {/* Brand */}
      <div className="px-5 pt-6 pb-5 rangoli-bg">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl marigold-gradient flex items-center justify-center text-xl shadow-lg shadow-amber-400/30 shrink-0">🕉</div>
          <div>
            <p className="font-black text-white text-sm leading-tight">Bal Mitra Mandal</p>
            <p className="text-amber-300 text-[11px] font-semibold tracking-widest uppercase mt-0.5">Bhilad · 2026</p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-1.5 bg-white/8 rounded-xl px-3 py-2">
          <Sparkles size={11} className="text-amber-300 shrink-0" />
          <span className="text-white/70 text-[11px] font-medium">Ganesh Utsav Management</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="text-indigo-500 text-[10px] font-black uppercase tracking-[0.18em] px-3 mb-3">Sections</p>
        {NAV.map(({ id, label, sub, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button key={id} onClick={() => { onChange(id); onClose?.(); }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-150 group"
              style={isActive ? { background: '#F59E0B', boxShadow: '0 4px 14px rgba(245,158,11,0.35)' } : {}}
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors"
                style={{ background: isActive ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.06)' }}>
                <Icon size={15} style={{ color: isActive ? '#fff' : '#818CF8' }} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold leading-tight" style={{ color: isActive ? '#fff' : '#C7D2FE' }}>{label}</p>
                <p className="text-[11px] leading-tight mt-0.5 truncate" style={{ color: isActive ? 'rgba(255,255,255,0.65)' : '#4C4980' }}>{sub}</p>
              </div>
              {isActive && <div className="w-1.5 h-1.5 rounded-full bg-white/60 shrink-0" />}
            </button>
          );
        })}
      </nav>

      {/* User menu */}
      <div className="p-3 border-t border-white/8">
        <button onClick={() => setShowUserMenu(v => !v)}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/6 transition group">
          <div className="w-8 h-8 rounded-lg marigold-gradient flex items-center justify-center text-xs font-black text-indigo-900 shrink-0">{initials}</div>
          <div className="flex-1 min-w-0 text-left">
            <p className="text-sm font-semibold text-white truncate leading-tight">{user.name || 'Admin'}</p>
            <p className="text-[11px] text-indigo-400 truncate">{user.email}</p>
          </div>
          <ChevronDown size={13} className={`text-indigo-400 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
        </button>
        {showUserMenu && (
          <div className="mt-1 rounded-xl overflow-hidden border border-white/10">
            <button onClick={onLogout}
              className="w-full flex items-center gap-2.5 px-4 py-3 text-sm font-semibold text-red-400 hover:bg-red-500/10 transition">
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        )}
        <p className="text-indigo-600 text-[10px] text-center mt-3">🙏 Jai Shree Ganesh</p>
      </div>
    </div>
  );
}

export default function Sidebar({ active, onChange, user, onLogout }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 w-10 h-10 flex items-center justify-center rounded-xl text-white shadow-lg"
        style={{ background: '#1E1B4B' }}>
        <Menu size={18} />
      </button>
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-72 shadow-2xl" style={{ background: '#0F0E2A' }}>
            <button onClick={() => setOpen(false)} className="absolute top-5 right-4 text-indigo-400 hover:text-white transition"><X size={20} /></button>
            <NavContent active={active} onChange={onChange} user={user} onLogout={onLogout} onClose={() => setOpen(false)} />
          </div>
        </div>
      )}
      <div className="hidden md:flex flex-col w-64 h-screen sticky top-0 shrink-0" style={{ background: '#0F0E2A' }}>
        <NavContent active={active} onChange={onChange} user={user} onLogout={onLogout} />
      </div>
    </>
  );
}
