import { Link } from 'react-router-dom';
import { BookOpen, ClipboardList, Trophy, Target, ChevronRight, Star, Flame, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import ProgressBar from '../components/ProgressBar';
import ModuleCard from '../components/ModuleCard';
import modules from '../data/modules';
import quotes from '../data/quotes';

export default function Dashboard({ user, progress, progressHook }) {
  const { getCurrentLevel, getNextLevel, getLevelProgress, getOverallProgress } = progressHook;
  const currentLevel = getCurrentLevel();
  const nextLevel = getNextLevel();
  const levelPct = getLevelProgress();
  const overallPct = getOverallProgress();

  const [quote] = useState(() => quotes[Math.floor(Math.random() * quotes.length)]);

  // Current active module (first incomplete)
  const activeModule = modules.find(m => !progress.completedModules.includes(m.id));
  const recentActivity = buildActivity(progress);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 page-enter">
      {/* Welcome header */}
      <div className="mb-8">
        <p className="text-sm text-slate-500 font-medium">Buenos días,</p>
        <h1 className="text-3xl font-black text-slate-900 mt-0.5">
          {user?.name?.split(' ')[0] || 'Líder'} 👋
        </h1>
        <p className="text-slate-500 mt-1 text-sm">{user?.role} · {user?.years} en liderazgo</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={BookOpen} label="Módulos completados" value={`${progress.completedModules.length}/8`} color="#2B6CC4" />
        <StatCard icon={Star} label="Puntos XP" value={progress.xp} color="#E07B20" />
        <StatCard icon={Flame} label="Racha actual" value={`${progress.loginStreak} días`} color="#ef4444" />
        <StatCard icon={Trophy} label="Insignias" value={`${progress.earnedBadges.length}/13`} color="#8b5cf6" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Overall progress */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-bold text-slate-900">Progreso del programa</h2>
                <p className="text-xs text-slate-500 mt-0.5">{overallPct}% completado</p>
              </div>
              <span className="text-2xl font-black text-[#2B6CC4]">{overallPct}%</span>
            </div>
            <ProgressBar value={overallPct} max={100} color="#2B6CC4" height={10} />
          </div>

          {/* Level card */}
          <div className="bg-gradient-to-br from-[#0F1B2D] to-[#1e3a5f] rounded-2xl p-6 text-white">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wide font-semibold">Nivel actual</p>
                <h2 className="text-xl font-black mt-1" style={{ color: currentLevel.color }}>{currentLevel.name}</h2>
                <p className="text-sm text-slate-400 mt-1">{progress.xp} XP totales</p>
              </div>
              <TrendingUp size={28} className="text-[#4A9AE8]" />
            </div>
            <ProgressBar value={levelPct} max={100} color="#E07B20" height={8} />
            {nextLevel && (
              <p className="text-xs text-slate-400 mt-2">
                Próximo nivel: <span className="text-white font-semibold">{nextLevel.name}</span> ({nextLevel.minXP - progress.xp} XP restantes)
              </p>
            )}
          </div>

          {/* Active module */}
          {activeModule && (
            <div>
              <h2 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-5 rounded-full bg-[#2B6CC4]" />
                Módulo activo
              </h2>
              <ModuleCard
                module={activeModule}
                completedLessons={progress.completedLessons}
                completedModules={progress.completedModules}
              />
            </div>
          )}

          {/* Quick access modules */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold text-slate-900 flex items-center gap-2">
                <span className="w-1.5 h-5 rounded-full bg-[#E07B20]" />
                Todos los módulos
              </h2>
              <Link to="/modulos" className="text-xs text-[#2B6CC4] font-semibold flex items-center gap-1 hover:underline">
                Ver todos <ChevronRight size={12} />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {modules.slice(0, 4).map(m => (
                <ModuleCard
                  key={m.id}
                  module={m}
                  completedLessons={progress.completedLessons}
                  completedModules={progress.completedModules}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Quote */}
          <div className="bg-[#2B6CC4] rounded-2xl p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-200 mb-3">Reflexión del día</p>
            <blockquote className="text-sm font-medium leading-relaxed">"{quote.text}"</blockquote>
            <p className="text-xs text-blue-200 mt-3">— {quote.author}</p>
          </div>

          {/* Quick actions */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900 mb-3 text-sm">Acciones rápidas</h3>
            <div className="space-y-2">
              <QuickAction to="/diagnostico" icon={ClipboardList} label="Hacer Diagnóstico" sub="40 preguntas · 15 min" color="#2B6CC4" done={progress.assessmentDone} />
              <QuickAction to="/modulos" icon={BookOpen} label="Continuar módulo" sub={activeModule?.title || 'Todos completados'} color="#4A9AE8" />
              <QuickAction to="/mi-plan" icon={Target} label="Mi Plan de Coaching" sub="Objetivos y reflexión" color="#E07B20" />
              <QuickAction to="/logros" icon={Trophy} label="Ver logros" sub={`${progress.earnedBadges.length} insignias ganadas`} color="#8b5cf6" />
            </div>
          </div>

          {/* Recent activity */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <h3 className="font-bold text-slate-900 mb-3 text-sm">Actividad reciente</h3>
            {recentActivity.length > 0 ? (
              <div className="space-y-3">
                {recentActivity.map((a, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-sm shrink-0">
                      {a.icon}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-700">{a.title}</p>
                      <p className="text-[11px] text-slate-400">{a.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-sm text-slate-400">Aún no hay actividad registrada.</p>
                <Link to="/modulos" className="text-xs text-[#2B6CC4] font-semibold mt-1 inline-block hover:underline">
                  Comienza tu primer módulo →
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}15` }}>
          <Icon size={16} style={{ color }} />
        </div>
        <p className="text-xs text-slate-500 font-medium leading-tight">{label}</p>
      </div>
      <p className="text-2xl font-black text-slate-900">{value}</p>
    </div>
  );
}

function QuickAction({ to, icon: Icon, label, sub, color, done }) {
  return (
    <Link to={to} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition group">
      <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${color}15` }}>
        <Icon size={16} style={{ color }} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-slate-800 truncate">{label}</p>
        <p className="text-xs text-slate-400 truncate">{sub}</p>
      </div>
      {done && <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">✓</span>}
      <ChevronRight size={14} className="text-slate-300 group-hover:text-slate-500 transition shrink-0" />
    </Link>
  );
}

function buildActivity(progress) {
  const items = [];
  if (progress.assessmentDone) items.push({ icon: '📊', title: 'Diagnóstico completado', sub: '+200 XP' });
  progress.completedModules.slice(-3).reverse().forEach(id => {
    const m = modules.find(mo => mo.id === id);
    if (m) items.push({ icon: m.icon, title: `Módulo completado: ${m.title}`, sub: '+300 XP' });
  });
  progress.earnedBadges.slice(-2).reverse().forEach(bid => {
    items.push({ icon: '🏆', title: 'Nueva insignia desbloqueada', sub: bid });
  });
  return items.slice(0, 5);
}
