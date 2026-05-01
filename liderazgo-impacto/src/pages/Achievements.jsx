import BadgeCard from '../components/BadgeCard';
import badges from '../data/badges';
import { Trophy, Medal, Users } from 'lucide-react';

const LEADERBOARD = [
  { name: 'María González', role: 'Directora Comercial', xp: 4820, level: 'Líder de Impacto', avatar: 'MG' },
  { name: 'Carlos Mendoza', role: 'Gerente de Operaciones', xp: 4210, level: 'Líder de Impacto', avatar: 'CM' },
  { name: 'Ana Ramírez', role: 'Gerente de RRHH', xp: 3890, level: 'Líder de Impacto', avatar: 'AR' },
  { name: 'Roberto Sánchez', role: 'Supervisor de Producción', xp: 3540, level: 'Líder Funcional', avatar: 'RS' },
  { name: 'Patricia Torres', role: 'Jefa de Calidad', xp: 3110, level: 'Líder Funcional', avatar: 'PT' },
  { name: 'Miguel Herrera', role: 'Coordinador de Proyectos', xp: 2780, level: 'Líder Funcional', avatar: 'MH' },
  { name: 'Laura Vega', role: 'Supervisora de Ventas', xp: 2430, level: 'Líder Funcional', avatar: 'LV' },
  { name: 'Diego Morales', role: 'Gerente de TI', xp: 2100, level: 'Líder Emergente', avatar: 'DM' },
  { name: 'Sofía Jiménez', role: 'Coordinadora de Logística', xp: 1750, level: 'Líder Emergente', avatar: 'SJ' },
  { name: 'Fernando Cruz', role: 'Supervisor de Almacén', xp: 1340, level: 'Líder Emergente', avatar: 'FC' },
];

const AVATAR_COLORS = [
  '#2B6CC4', '#4A9AE8', '#E07B20', '#10b981', '#8b5cf6',
  '#ef4444', '#f59e0b', '#06b6d4', '#ec4899', '#6366f1',
];

export default function Achievements({ progress, user }) {
  const earnedCount = progress.earnedBadges.length;

  const userXP = progress.xp;
  const allPlayers = [...LEADERBOARD, { name: user?.name || 'Tú', role: user?.role || '', xp: userXP, isUser: true, avatar: user?.name?.[0]?.toUpperCase() || 'T' }]
    .sort((a, b) => b.xp - a.xp);
  const userRank = allPlayers.findIndex(p => p.isUser) + 1;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 page-enter">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-900">Logros</h1>
        <p className="text-slate-500 mt-1 text-sm">{earnedCount} de {badges.length} insignias obtenidas</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Badge wall */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center gap-2 mb-5">
              <Trophy size={20} className="text-[#E07B20]" />
              <h2 className="font-bold text-slate-900">Muro de insignias</h2>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
              {badges.map(b => (
                <BadgeCard key={b.id} badge={b} earned={progress.earnedBadges.includes(b.id)} />
              ))}
            </div>
            {earnedCount === 0 && (
              <div className="text-center py-8 text-slate-400 text-sm">
                <Trophy size={32} className="mx-auto mb-2 opacity-30" />
                Completa lecciones y módulos para desbloquear insignias.
              </div>
            )}
          </div>
        </div>

        {/* Leaderboard */}
        <div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center gap-2 mb-5">
              <Users size={18} className="text-[#2B6CC4]" />
              <h2 className="font-bold text-slate-900">Tabla de posiciones</h2>
            </div>

            {/* User position */}
            <div className="bg-[#2B6CC4]/5 border border-[#2B6CC4]/20 rounded-xl p-3 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">Tu posición</span>
                <span className="text-lg font-black text-[#2B6CC4]">#{userRank}</span>
              </div>
              <p className="text-sm font-bold text-slate-800 mt-0.5">{user?.name || 'Tú'}</p>
              <p className="text-xs text-slate-500">{userXP} XP</p>
            </div>

            <div className="space-y-2">
              {allPlayers.slice(0, 10).map((p, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-3 p-2.5 rounded-xl transition ${
                    p.isUser ? 'bg-[#2B6CC4]/5 border border-[#2B6CC4]/20' : 'hover:bg-slate-50'
                  }`}
                >
                  <span className={`text-xs font-black w-5 text-center ${
                    i === 0 ? 'text-yellow-500' : i === 1 ? 'text-slate-400' : i === 2 ? 'text-orange-400' : 'text-slate-300'
                  }`}>
                    {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}`}
                  </span>
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                    style={{ backgroundColor: AVATAR_COLORS[i % AVATAR_COLORS.length] }}
                  >
                    {p.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-semibold truncate ${p.isUser ? 'text-[#2B6CC4]' : 'text-slate-800'}`}>
                      {p.name} {p.isUser && '(Tú)'}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">{p.role || p.level}</p>
                  </div>
                  <span className="text-xs font-bold text-slate-600 shrink-0">{p.xp}</span>
                </div>
              ))}
            </div>
          </div>

          {/* XP summary */}
          <div className="bg-gradient-to-br from-[#0F1B2D] to-[#1e3a5f] rounded-2xl p-5 mt-4 text-white">
            <div className="flex items-center gap-2 mb-3">
              <Medal size={18} className="text-[#E07B20]" />
              <h3 className="font-bold text-sm">Tu resumen</h3>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Módulos completados</span>
                <span className="font-bold">{progress.completedModules.length}/8</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Lecciones</span>
                <span className="font-bold">{progress.completedLessons.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Retos completados</span>
                <span className="font-bold">{progress.completedChallenges.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Diagnóstico</span>
                <span className="font-bold">{progress.assessmentDone ? '✓' : '—'}</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2 mt-2">
                <span className="text-slate-300 font-medium">Total XP</span>
                <span className="font-black text-[#E07B20] text-sm">{userXP}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
