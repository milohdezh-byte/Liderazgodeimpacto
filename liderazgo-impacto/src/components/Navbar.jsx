import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, ClipboardList, BookOpen, Trophy, Target, Menu, X, Zap } from 'lucide-react';
import { useState } from 'react';
import ProgressBar from './ProgressBar';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/diagnostico', label: 'Diagnóstico', icon: ClipboardList },
  { to: '/modulos', label: 'Módulos', icon: BookOpen },
  { to: '/mi-plan', label: 'Mi Plan', icon: Target },
  { to: '/logros', label: 'Logros', icon: Trophy },
];

export default function Navbar({ user, progress, currentLevel, levelProgress }) {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-[#2B6CC4] flex items-center justify-center shrink-0">
              <span className="text-white font-black text-sm tracking-tight">LI</span>
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-slate-900 leading-tight">Liderazgo de Impacto</p>
              <p className="text-[10px] text-slate-400 leading-tight">by Excellentia Group</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
              const active = location.pathname.startsWith(to);
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#2B6CC4] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon size={15} />
                  {label}
                </Link>
              );
            })}
          </div>

          {/* Right: user + XP */}
          <div className="flex items-center gap-3">
            {/* XP badge */}
            <div className="hidden sm:flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5">
              <Zap size={14} className="text-[#E07B20]" />
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-xs font-bold text-slate-800">{progress?.xp || 0} XP</span>
                </div>
                <div className="w-20 mt-0.5">
                  <ProgressBar value={levelProgress} max={100} color="#E07B20" height={3} />
                </div>
              </div>
              <div className="text-[10px] font-semibold text-[#2B6CC4] hidden lg:block max-w-[90px] truncate">
                {currentLevel?.name}
              </div>
            </div>

            {/* Avatar */}
            <div className="w-9 h-9 rounded-full bg-[#2B6CC4] flex items-center justify-center shrink-0">
              <span className="text-white font-bold text-sm">
                {user?.name ? user.name[0].toUpperCase() : 'U'}
              </span>
            </div>

            {/* Mobile menu */}
            <button
              className="md:hidden p-1.5 rounded-lg hover:bg-slate-100 text-slate-600"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
            const active = location.pathname.startsWith(to);
            return (
              <Link
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active ? 'bg-[#2B6CC4] text-white' : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon size={16} />
                {label}
              </Link>
            );
          })}
          <div className="flex items-center gap-2 px-3 py-2 mt-1 border-t border-slate-100 pt-3">
            <Zap size={14} className="text-[#E07B20]" />
            <span className="text-xs font-bold text-slate-700">{progress?.xp || 0} XP</span>
            <span className="text-xs text-slate-400">·</span>
            <span className="text-xs text-[#2B6CC4] font-medium">{currentLevel?.name}</span>
          </div>
        </div>
      )}
    </nav>
  );
}
