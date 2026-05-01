import ModuleCard from '../components/ModuleCard';
import modules from '../data/modules';
import { BookOpen, CheckCircle } from 'lucide-react';

export default function Modules({ progress }) {
  const completed = progress.completedModules.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 page-enter">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-900">Módulos del programa</h1>
        <p className="text-slate-500 mt-1 text-sm">
          Metodología IMPACT · 8 módulos · {completed}/8 completados
        </p>
      </div>

      {/* Summary bar */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 text-center">
          <p className="text-3xl font-black text-[#2B6CC4]">{completed}</p>
          <p className="text-xs text-slate-500 mt-1">Módulos completados</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 text-center">
          <p className="text-3xl font-black text-[#E07B20]">{progress.completedLessons.length}</p>
          <p className="text-xs text-slate-500 mt-1">Lecciones completadas</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 text-center">
          <p className="text-3xl font-black text-green-600">{Object.keys(progress.quizScores).length}</p>
          <p className="text-xs text-slate-500 mt-1">Evaluaciones realizadas</p>
        </div>
      </div>

      {/* Methodology note */}
      <div className="bg-gradient-to-r from-[#2B6CC4]/5 to-[#4A9AE8]/5 border border-[#2B6CC4]/20 rounded-2xl p-5 mb-8">
        <div className="flex items-start gap-3">
          <BookOpen size={20} className="text-[#2B6CC4] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Metodología IMPACT</h3>
            <p className="text-slate-600 text-xs mt-1 leading-relaxed">
              Cada módulo sigue la metodología IMPACT: <strong>20% teoría</strong> (conceptos y marcos de referencia),
              <strong> 40% práctica</strong> (ejercicios reflexivos de aplicación), <strong>40% aplicación</strong> (retos reales en tu entorno laboral). El aprendizaje más poderoso ocurre cuando el conocimiento se convierte en acción.
            </p>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {modules.map(m => (
          <ModuleCard
            key={m.id}
            module={m}
            completedLessons={progress.completedLessons}
            completedModules={progress.completedModules}
          />
        ))}
      </div>
    </div>
  );
}
