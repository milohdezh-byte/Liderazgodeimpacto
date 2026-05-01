import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

const ROLES = ['Supervisor', 'Gerente', 'Director', 'Empresario', 'Otro'];
const YEARS = ['Menos de 1 año', '1-3 años', '4-7 años', '8-15 años', 'Más de 15 años'];

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [years, setYears] = useState('');

  const canNext1 = name.trim().length >= 2;
  const canNext2 = role !== '';
  const canFinish = years !== '';

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F1B2D] via-[#1a2d4a] to-[#0F1B2D] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-[#2B6CC4] flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-black text-2xl tracking-tight">LI</span>
          </div>
          <h1 className="text-2xl font-black text-white">Liderazgo de Impacto</h1>
          <p className="text-slate-400 text-sm mt-1">by Excellentia Group</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          {/* Progress dots */}
          <div className="flex gap-2 justify-center mb-8">
            {[1, 2, 3].map(s => (
              <div key={s} className={`h-2 rounded-full transition-all duration-300 ${
                s === step ? 'w-8 bg-[#2B6CC4]' : s < step ? 'w-4 bg-[#4A9AE8]' : 'w-4 bg-slate-200'
              }`} />
            ))}
          </div>

          {step === 1 && (
            <div className="page-enter">
              <h2 className="text-2xl font-black text-slate-900 mb-2">¡Bienvenido!</h2>
              <p className="text-slate-500 text-sm mb-6">
                Este programa está diseñado para líderes que quieren hacer la diferencia. Empecemos por conocerte.
              </p>
              <label className="block text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wide">
                ¿Cómo te llamas?
              </label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && canNext1 && setStep(2)}
                placeholder="Tu nombre completo"
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-[#2B6CC4] focus:outline-none text-slate-900 font-medium transition-colors"
                autoFocus
              />
              <button
                onClick={() => setStep(2)}
                disabled={!canNext1}
                className="w-full mt-5 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#2B6CC4] text-white font-bold text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#2460ad] transition"
              >
                Continuar <ArrowRight size={16} />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="page-enter">
              <h2 className="text-2xl font-black text-slate-900 mb-1">Hola, {name.split(' ')[0]} 👋</h2>
              <p className="text-slate-500 text-sm mb-6">¿Cuál es tu rol actual?</p>
              <div className="grid grid-cols-1 gap-2">
                {ROLES.map(r => (
                  <button
                    key={r}
                    onClick={() => setRole(r)}
                    className={`px-4 py-3.5 rounded-xl border-2 text-sm font-semibold text-left transition-all ${
                      role === r
                        ? 'border-[#2B6CC4] bg-blue-50 text-[#2B6CC4]'
                        : 'border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setStep(3)}
                disabled={!canNext2}
                className="w-full mt-5 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#2B6CC4] text-white font-bold text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#2460ad] transition"
              >
                Continuar <ArrowRight size={16} />
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="page-enter">
              <h2 className="text-2xl font-black text-slate-900 mb-1">Casi listo</h2>
              <p className="text-slate-500 text-sm mb-6">¿Cuántos años llevas en roles de liderazgo?</p>
              <div className="relative">
                <select
                  value={years}
                  onChange={e => setYears(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border-2 border-slate-200 focus:border-[#2B6CC4] focus:outline-none text-slate-900 font-medium appearance-none bg-white transition-colors"
                >
                  <option value="">Selecciona...</option>
                  {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
                <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
              <button
                onClick={() => onComplete({ name, role, years })}
                disabled={!canFinish}
                className="w-full mt-5 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#2B6CC4] text-white font-bold text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#2460ad] transition"
              >
                Comenzar mi programa <ArrowRight size={16} />
              </button>
              <p className="text-center text-xs text-slate-400 mt-4">
                Toda tu información se guarda localmente en tu dispositivo.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
