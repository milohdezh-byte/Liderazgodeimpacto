import { Link } from 'react-router-dom';
import { CheckCircle, Clock, ChevronRight } from 'lucide-react';
import ProgressBar from './ProgressBar';

export default function ModuleCard({ module, completedLessons, completedModules }) {
  const totalLessons = module.lessons.length;
  const done = module.lessons.filter(l => completedLessons.includes(`${module.id}-${l.id}`)).length;
  const isComplete = completedModules.includes(module.id);
  const pct = totalLessons > 0 ? Math.round((done / totalLessons) * 100) : 0;

  return (
    <Link
      to={`/modulos/${module.slug}`}
      className="group flex flex-col bg-white rounded-2xl border border-slate-200 hover:border-[#2B6CC4] hover:shadow-lg transition-all duration-200 overflow-hidden"
    >
      <div className="p-5 flex items-start gap-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
          style={{ backgroundColor: `${module.color}15` }}
        >
          {module.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Módulo {module.id}</p>
              <h3 className="font-bold text-slate-900 text-sm mt-0.5 leading-tight">{module.title}</h3>
              <p className="text-xs text-slate-500 mt-0.5">{module.subtitle}</p>
            </div>
            {isComplete ? (
              <CheckCircle size={20} className="text-green-500 shrink-0 mt-0.5" />
            ) : (
              <ChevronRight size={18} className="text-slate-300 group-hover:text-[#2B6CC4] transition-colors shrink-0 mt-0.5" />
            )}
          </div>
          <div className="flex items-center gap-2 mt-3">
            <Clock size={12} className="text-slate-400" />
            <span className="text-xs text-slate-400">{module.duration}</span>
          </div>
        </div>
      </div>
      <div className="px-5 pb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-slate-500">{done}/{totalLessons} lecciones</span>
          <span className="text-xs font-semibold" style={{ color: module.color }}>{pct}%</span>
        </div>
        <ProgressBar value={done} max={totalLessons} color={module.color} height={5} />
      </div>
    </Link>
  );
}
