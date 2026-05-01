import { useState } from 'react';
import { useStorage } from '../hooks/useStorage';
import { Target, BookOpen, PenLine, ChevronDown, ChevronUp, Save, Plus, Trash2 } from 'lucide-react';
import { useStorage as useStorageAlias } from '../hooks/useStorage';

const LEVELS_MAXWELL = [
  { level: 1, title: 'Posición', description: 'La gente te sigue porque tiene que hacerlo.' },
  { level: 2, title: 'Permiso', description: 'La gente te sigue porque quiere, por la relación.' },
  { level: 3, title: 'Producción', description: 'La gente te sigue por tus resultados.' },
  { level: 4, title: 'Desarrollo', description: 'La gente te sigue por lo que haces por ellos.' },
  { level: 5, title: 'Pináculo', description: 'La gente te sigue por lo que eres y representas.' },
];

const PILLARS_PLAN = ['Autoliderazgo', 'Influencia', 'Ejecución', 'Cultura', 'Legado'];

const DEFAULT_GOALS = [
  { id: 1, pillar: 'Autoliderazgo', goal: '', specific: '', measurable: '', achievable: '', relevant: '', time: '' },
  { id: 2, pillar: 'Influencia', goal: '', specific: '', measurable: '', achievable: '', relevant: '', time: '' },
  { id: 3, pillar: 'Ejecución', goal: '', specific: '', measurable: '', achievable: '', relevant: '', time: '' },
];

export default function CoachingPlan({ user, progress }) {
  const [goals, setGoals] = useStorage('coaching_goals', DEFAULT_GOALS);
  const [journal, setJournal] = useStorage('coaching_journal', []);
  const [maxwellRating, setMaxwellRating] = useStorage('maxwell_rating', null);
  const [pillarNotes, setPillarNotes] = useStorage('pillar_notes', {});
  const [growAnswers, setGrowAnswers] = useStorage('grow_answers', {});
  const [journalEntry, setJournalEntry] = useState('');
  const [openGoal, setOpenGoal] = useState(null);
  const [activeTab, setActiveTab] = useState('goals');

  const savedResults = (() => {
    try { return JSON.parse(localStorage.getItem('liderazgo_assessment')); } catch { return null; }
  })();

  const addJournalEntry = () => {
    if (!journalEntry.trim()) return;
    const entry = {
      id: Date.now(),
      text: journalEntry,
      date: new Date().toLocaleDateString('es-MX', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
    };
    setJournal(prev => [entry, ...prev]);
    setJournalEntry('');
  };

  const updateGoal = (id, field, value) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, [field]: value } : g));
  };

  const addGoal = () => {
    const newId = Date.now();
    setGoals(prev => [...prev, { id: newId, pillar: 'Autoliderazgo', goal: '', specific: '', measurable: '', achievable: '', relevant: '', time: '' }]);
    setOpenGoal(newId);
  };

  const removeGoal = (id) => setGoals(prev => prev.filter(g => g.id !== id));

  const TABS = [
    { id: 'goals', label: 'Metas SMART' },
    { id: 'journal', label: 'Diario' },
    { id: 'maxwell', label: '5 Niveles' },
    { id: 'grow', label: 'GROW+R' },
    { id: 'notes', label: 'Notas por pilar' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 page-enter">
      <div className="mb-6">
        <h1 className="text-3xl font-black text-slate-900">Mi Plan de Coaching</h1>
        <p className="text-slate-500 mt-1 text-sm">Plan de desarrollo personal generado a partir de tu diagnóstico y objetivos</p>
      </div>

      {/* Assessment summary if available */}
      {savedResults && (
        <div className="bg-gradient-to-r from-[#0F1B2D] to-[#1e3a5f] rounded-2xl p-5 text-white mb-6">
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-wide mb-2">Basado en tu diagnóstico</p>
          <div className="flex flex-wrap gap-4">
            <div>
              <p className="text-2xl font-black">{savedResults.overall?.toFixed(1)}<span className="text-base font-normal text-slate-400">/5</span></p>
              <p className="text-xs text-slate-400">Puntuación global</p>
            </div>
            <div
              className="px-3 py-1.5 rounded-full text-xs font-bold self-start mt-1"
              style={{ backgroundColor: savedResults.level?.bg, color: savedResults.level?.color }}
            >
              {savedResults.level?.label}
            </div>
            <div className="ml-auto text-right text-xs text-slate-400">
              <p>Fortaleza principal:</p>
              <p className="font-semibold text-white">{savedResults.strengths?.[0]?.label}</p>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl mb-6 overflow-x-auto">
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`px-3 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
              activeTab === t.id ? 'bg-white text-[#2B6CC4] shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* SMART Goals */}
      {activeTab === 'goals' && (
        <div className="page-enter space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Define metas específicas para cada área de desarrollo</p>
            <button onClick={addGoal} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#2B6CC4] text-white text-xs font-bold hover:bg-[#2460ad] transition">
              <Plus size={13} /> Nueva meta
            </button>
          </div>
          {goals.map(g => (
            <GoalCard key={g.id} goal={g} isOpen={openGoal === g.id} onToggle={() => setOpenGoal(openGoal === g.id ? null : g.id)} onUpdate={updateGoal} onRemove={removeGoal} />
          ))}
        </div>
      )}

      {/* Journal */}
      {activeTab === 'journal' && (
        <div className="page-enter">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-4">
            <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
              <PenLine size={16} className="text-[#2B6CC4]" /> Nueva reflexión semanal
            </h3>
            <textarea
              rows={4}
              value={journalEntry}
              onChange={e => setJournalEntry(e.target.value)}
              placeholder="¿Qué aprendiste esta semana? ¿Qué pusiste en práctica? ¿Qué retos enfrentaste? ¿Qué harás diferente la próxima semana?"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#2B6CC4] focus:outline-none text-sm resize-none transition-colors"
            />
            <div className="flex justify-end mt-3">
              <button
                onClick={addJournalEntry}
                disabled={!journalEntry.trim()}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2B6CC4] text-white text-sm font-bold disabled:opacity-40 hover:bg-[#2460ad] transition"
              >
                <Save size={14} /> Guardar
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {journal.length === 0 && (
              <div className="text-center py-12 text-slate-400">
                <PenLine size={32} className="mx-auto mb-2 opacity-30" />
                <p className="text-sm">Aún no tienes entradas en tu diario.</p>
              </div>
            )}
            {journal.map(e => (
              <div key={e.id} className="bg-white rounded-2xl border border-slate-200 p-5">
                <p className="text-xs font-semibold text-[#2B6CC4] mb-2">{e.date}</p>
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">{e.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Maxwell 5 levels */}
      {activeTab === 'maxwell' && (
        <div className="page-enter">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="font-bold text-slate-900 mb-1">Los 5 Niveles de Liderazgo</h3>
            <p className="text-sm text-slate-500 mb-5">¿En qué nivel estás ejerciendo tu liderazgo actualmente con la mayoría de tu equipo?</p>
            <div className="space-y-3">
              {LEVELS_MAXWELL.map(l => (
                <button
                  key={l.level}
                  onClick={() => setMaxwellRating(l.level)}
                  className={`w-full flex items-start gap-4 p-4 rounded-xl border-2 text-left transition-all ${
                    maxwellRating === l.level
                      ? 'border-[#2B6CC4] bg-blue-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-black shrink-0 ${
                    maxwellRating === l.level ? 'bg-[#2B6CC4] text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {l.level}
                  </div>
                  <div>
                    <p className={`font-bold text-sm ${maxwellRating === l.level ? 'text-[#2B6CC4]' : 'text-slate-800'}`}>
                      Nivel {l.level}: {l.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{l.description}</p>
                  </div>
                </button>
              ))}
            </div>
            {maxwellRating && (
              <div className="mt-5 bg-[#2B6CC4]/5 border border-[#2B6CC4]/20 rounded-xl p-4">
                <p className="text-xs font-semibold text-[#2B6CC4] mb-1">Tu evaluación</p>
                <p className="text-sm text-slate-700">
                  Te ubicas en el <strong>Nivel {maxwellRating}: {LEVELS_MAXWELL[maxwellRating - 1].title}</strong>.
                  {maxwellRating < 5 && ` El siguiente paso hacia el Nivel ${maxwellRating + 1} (${LEVELS_MAXWELL[maxwellRating].title}) requiere: ${getMaxwellAdvice(maxwellRating)}`}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* GROW+R */}
      {activeTab === 'grow' && (
        <div className="page-enter">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h3 className="font-bold text-slate-900 mb-1">Conversación GROW+R</h3>
            <p className="text-sm text-slate-500 mb-5">Marco de coaching para resolver desafíos y definir acciones concretas</p>
            {GROW_FIELDS.map(f => (
              <div key={f.key} className="mb-5">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-black" style={{ backgroundColor: f.color }}>
                    {f.key.toUpperCase()}
                  </div>
                  <div>
                    <span className="text-sm font-bold text-slate-800">{f.label}</span>
                    <span className="text-xs text-slate-400 ml-2">{f.sub}</span>
                  </div>
                </div>
                <textarea
                  rows={3}
                  value={growAnswers[f.key] || ''}
                  onChange={e => setGrowAnswers(prev => ({ ...prev, [f.key]: e.target.value }))}
                  placeholder={f.placeholder}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#2B6CC4] focus:outline-none text-sm resize-none transition-colors"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Pillar notes */}
      {activeTab === 'notes' && (
        <div className="page-enter space-y-4">
          {PILLARS_PLAN.map(p => (
            <div key={p} className="bg-white rounded-2xl border border-slate-200 p-5">
              <h3 className="font-bold text-slate-800 text-sm mb-3">{p}</h3>
              <textarea
                rows={3}
                value={pillarNotes[p] || ''}
                onChange={e => setPillarNotes(prev => ({ ...prev, [p]: e.target.value }))}
                placeholder={`Notas de progreso, reflexiones y compromisos para ${p}...`}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#2B6CC4] focus:outline-none text-sm resize-none transition-colors"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const GROW_FIELDS = [
  { key: 'g', label: 'Goal — Meta', sub: '¿Qué quieres lograr?', color: '#2B6CC4', placeholder: 'Define el objetivo que quieres alcanzar de forma específica...' },
  { key: 'r', label: 'Reality — Realidad', sub: '¿Dónde estás hoy?', color: '#4A9AE8', placeholder: 'Describe la situación actual, los hechos, qué está pasando realmente...' },
  { key: 'o', label: 'Options — Opciones', sub: '¿Qué podrías hacer?', color: '#E07B20', placeholder: 'Lista todas las posibles acciones o caminos para avanzar hacia tu meta...' },
  { key: 'w', label: 'Will — Voluntad', sub: '¿Qué harás exactamente?', color: '#10b981', placeholder: '¿Qué acción específica tomarás? ¿Cuándo? ¿Cómo medirás el avance?...' },
  { key: 'rr', label: 'Review — Revisión', sub: '¿Cuándo y cómo revisarás?', color: '#8b5cf6', placeholder: '¿Cuál es la fecha de revisión? ¿Qué indicadores usarás para saber si avanzas?...' },
];

function GoalCard({ goal, isOpen, onToggle, onUpdate, onRemove }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-3 p-5 text-left hover:bg-slate-50 transition"
      >
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-xs px-2 py-0.5 rounded-full bg-[#2B6CC4]/10 text-[#2B6CC4] font-semibold">{goal.pillar}</span>
          </div>
          <p className="font-semibold text-slate-800 text-sm mt-1">
            {goal.goal || <span className="text-slate-400 italic">Sin título — haz clic para completar</span>}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={e => { e.stopPropagation(); onRemove(goal.id); }}
            className="p-1.5 rounded-lg hover:bg-red-50 text-slate-300 hover:text-red-400 transition"
          >
            <Trash2 size={14} />
          </button>
          {isOpen ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
        </div>
      </button>

      {isOpen && (
        <div className="border-t border-slate-100 p-5 space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1.5">Pilar</label>
            <select
              value={goal.pillar}
              onChange={e => onUpdate(goal.id, 'pillar', e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-[#2B6CC4] focus:outline-none text-sm"
            >
              {PILLARS_PLAN.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          {SMART_FIELDS.map(f => (
            <div key={f.key}>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1.5">{f.label}</label>
              {f.key === 'goal' ? (
                <input
                  type="text"
                  value={goal[f.key]}
                  onChange={e => onUpdate(goal.id, f.key, e.target.value)}
                  placeholder={f.placeholder}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-[#2B6CC4] focus:outline-none text-sm"
                />
              ) : (
                <textarea
                  rows={2}
                  value={goal[f.key]}
                  onChange={e => onUpdate(goal.id, f.key, e.target.value)}
                  placeholder={f.placeholder}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:border-[#2B6CC4] focus:outline-none text-sm resize-none"
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const SMART_FIELDS = [
  { key: 'goal', label: 'Meta (título)', placeholder: 'Describe tu meta en una oración...' },
  { key: 'specific', label: 'S — Específica', placeholder: '¿Qué exactamente quieres lograr? ¿Quién está involucrado?' },
  { key: 'measurable', label: 'M — Medible', placeholder: '¿Cómo sabrás que lo lograste? ¿Qué número o evidencia lo confirma?' },
  { key: 'achievable', label: 'A — Alcanzable', placeholder: '¿Por qué es alcanzable para ti? ¿Qué recursos o habilidades tienes?' },
  { key: 'relevant', label: 'R — Relevante', placeholder: '¿Por qué es importante esta meta para tu desarrollo como líder?' },
  { key: 'time', label: 'T — Tiempo', placeholder: '¿Cuál es la fecha límite? ¿Cuáles son los hitos intermedios?' },
];

function getMaxwellAdvice(currentLevel) {
  const advice = {
    1: 'enfocarte en construir relaciones genuinas con cada miembro de tu equipo, más allá de la jerarquía.',
    2: 'generar resultados consistentes y visibles que construyan tu credibilidad operativa.',
    3: 'invertir intencionalmente en el desarrollo y crecimiento de cada persona de tu equipo.',
    4: 'convertirte en un modelo de referencia cuya influencia trascienda tu posición y equipo.',
  };
  return advice[currentLevel] || '';
}
