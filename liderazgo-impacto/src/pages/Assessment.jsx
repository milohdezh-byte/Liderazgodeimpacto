import { useState } from 'react';
import { useStorage } from '../hooks/useStorage';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip,
} from 'recharts';
import { ChevronRight, ChevronLeft, RotateCcw, CheckCircle, TrendingUp, TrendingDown } from 'lucide-react';
import questions from '../data/questions';
import { PILLARS } from '../utils/constants';
import {
  calculatePillarScores, getOverallScore, getResultLevel,
  getTopStrengths, getWeakestAreas, getPillarFeedback, getDevelopmentActions,
} from '../utils/scoring';

const SCALE = [
  { value: 1, label: 'Nunca' },
  { value: 2, label: 'Raramente' },
  { value: 3, label: 'A veces' },
  { value: 4, label: 'Frecuentemente' },
  { value: 5, label: 'Siempre' },
];

export default function Assessment({ progressHook, addToast }) {
  const { completeAssessment } = progressHook;
  const [savedResults, setSavedResults] = useStorage('liderazgo_assessment', null);
  const [showHistory, setShowHistory] = useState(false);

  const [step, setStep] = useState('intro'); // intro | questions | results
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);

  const handleStart = () => { setStep('questions'); setCurrentQ(0); setAnswers({}); };

  const handleAnswer = (val) => {
    const newAnswers = { ...answers, [questions[currentQ].id]: val };
    setAnswers(newAnswers);
    if (currentQ + 1 < questions.length) {
      setTimeout(() => setCurrentQ(currentQ + 1), 200);
    } else {
      finishAssessment(newAnswers);
    }
  };

  const finishAssessment = (ans) => {
    const pillarScores = calculatePillarScores(ans);
    const overall = getOverallScore(pillarScores);
    const level = getResultLevel(overall);
    const strengths = getTopStrengths(pillarScores);
    const weaknesses = getWeakestAreas(pillarScores);
    const timestamp = new Date().toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' });

    const r = { pillarScores, overall, level, strengths, weaknesses, timestamp };
    setResults(r);
    setSavedResults(r);
    completeAssessment(addToast);
    setStep('results');
  };

  if (step === 'results' || (savedResults && showHistory)) {
    const r = results || savedResults;
    return <Results r={r} onRetake={() => { setShowHistory(false); handleStart(); }} />;
  }

  if (savedResults && !showHistory) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 page-enter">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={32} className="text-green-500" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-2">Diagnóstico completado</h2>
          <p className="text-slate-500 text-sm mb-2">Realizado el: {savedResults.timestamp}</p>
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mt-2 mb-6"
            style={{ backgroundColor: savedResults.level.bg, color: savedResults.level.color }}
          >
            {savedResults.level.label}
          </div>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => setShowHistory(true)}
              className="px-6 py-3 rounded-xl border-2 border-[#2B6CC4] text-[#2B6CC4] font-bold text-sm hover:bg-blue-50 transition"
            >
              Ver resultados
            </button>
            <button
              onClick={handleStart}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2B6CC4] text-white font-bold text-sm hover:bg-[#2460ad] transition"
            >
              <RotateCcw size={14} /> Realizar de nuevo
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'intro') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 page-enter">
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="bg-gradient-to-br from-[#0F1B2D] to-[#1e3a5f] p-8 text-white">
            <h1 className="text-3xl font-black mb-2">Diagnóstico de Liderazgo</h1>
            <p className="text-slate-300 text-sm">Evaluación en 5 Pilares · 40 preguntas · ~15 minutos</p>
          </div>
          <div className="p-8">
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Este diagnóstico te dará una foto clara de tu perfil de liderazgo actual, identificando fortalezas
              y áreas de oportunidad en los 5 pilares del programa: Autoliderazgo, Influencia, Ejecución, Cultura y Legado.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 mb-8">
              {PILLARS.map(p => (
                <div key={p.id} className="text-center p-3 rounded-xl" style={{ backgroundColor: `${p.color}10` }}>
                  <div className="w-8 h-8 rounded-full mx-auto mb-1.5 flex items-center justify-center" style={{ backgroundColor: `${p.color}20` }}>
                    <span style={{ color: p.color }} className="text-xs font-black">
                      {p.label[0]}
                    </span>
                  </div>
                  <p className="text-[11px] font-semibold text-slate-700">{p.label}</p>
                </div>
              ))}
            </div>
            <div className="bg-blue-50 rounded-xl p-4 mb-6 text-xs text-slate-600 leading-relaxed">
              <strong className="text-[#2B6CC4]">Instrucciones:</strong> Para cada afirmación, selecciona la opción que mejor describa tu comportamiento habitual como líder. Responde con honestidad — no hay respuestas correctas o incorrectas; este es tu punto de partida.
            </div>
            <button
              onClick={handleStart}
              className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-[#2B6CC4] text-white font-bold hover:bg-[#2460ad] transition"
            >
              Comenzar diagnóstico <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Questions view
  const q = questions[currentQ];
  const pillar = PILLARS.find(p => p.id === q.pillar);
  const progress = Math.round(((currentQ) / questions.length) * 100);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 page-enter">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-slate-400 font-medium">Pregunta {currentQ + 1} de {questions.length}</span>
          <span className="text-xs font-bold" style={{ color: pillar?.color }}>{pillar?.label}</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2">
          <div
            className="h-2 rounded-full transition-all duration-500"
            style={{ width: `${progress}%`, backgroundColor: pillar?.color || '#2B6CC4' }}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold mb-5"
          style={{ backgroundColor: `${pillar?.color}15`, color: pillar?.color }}>
          Pilar: {pillar?.label} · {q.competency}
        </div>

        <p className="text-slate-900 font-semibold text-lg leading-snug mb-8">{q.text}</p>

        <div className="grid grid-cols-5 gap-2">
          {SCALE.map(s => {
            const selected = answers[q.id] === s.value;
            return (
              <button
                key={s.value}
                onClick={() => handleAnswer(s.value)}
                className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all hover:scale-105 ${
                  selected
                    ? 'border-[#2B6CC4] bg-blue-50 scale-105'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <span className={`text-xl font-black ${selected ? 'text-[#2B6CC4]' : 'text-slate-400'}`}>
                  {s.value}
                </span>
                <span className="text-[10px] text-center font-medium text-slate-500 leading-tight">{s.label}</span>
              </button>
            );
          })}
        </div>

        {currentQ > 0 && (
          <button
            onClick={() => setCurrentQ(currentQ - 1)}
            className="mt-6 flex items-center gap-1 text-xs text-slate-400 hover:text-slate-600 transition"
          >
            <ChevronLeft size={14} /> Pregunta anterior
          </button>
        )}
      </div>
    </div>
  );
}

function Results({ r, onRetake }) {
  const radarData = PILLARS.map(p => ({
    pillar: p.label,
    score: r.pillarScores[p.id] || 0,
    fullMark: 5,
  }));

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 page-enter">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0F1B2D] to-[#1e3a5f] rounded-2xl p-6 sm:p-8 text-white mb-6">
        <p className="text-xs text-slate-400 uppercase tracking-wide font-semibold mb-2">Tus resultados</p>
        <h1 className="text-3xl font-black mb-1">Diagnóstico de Liderazgo</h1>
        <p className="text-slate-400 text-sm">{r.timestamp}</p>
        <div className="flex items-center gap-4 mt-4">
          <div>
            <p className="text-4xl font-black">{r.overall.toFixed(1)}<span className="text-xl font-medium text-slate-400">/5</span></p>
            <p className="text-slate-400 text-xs mt-0.5">Puntuación global</p>
          </div>
          <div
            className="px-4 py-2 rounded-full text-sm font-black"
            style={{ backgroundColor: r.level.bg, color: r.level.color }}
          >
            {r.level.label}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Radar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h3 className="font-bold text-slate-900 mb-4">Perfil por pilares</h3>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="pillar" tick={{ fontSize: 11, fill: '#64748b', fontWeight: 600 }} />
              <Radar
                dataKey="score"
                stroke="#2B6CC4"
                fill="#2B6CC4"
                fillOpacity={0.18}
                strokeWidth={2.5}
                dot={{ fill: '#2B6CC4', strokeWidth: 0, r: 4 }}
              />
              <Tooltip
                formatter={(v) => [v.toFixed(1), 'Puntuación']}
                contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }}
              />
            </RadarChart>
          </ResponsiveContainer>

          <div className="grid grid-cols-1 gap-2 mt-2">
            {PILLARS.map(p => (
              <div key={p.id} className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: p.color }} />
                <span className="text-xs text-slate-600 w-28 font-medium">{p.label}</span>
                <div className="flex-1 bg-slate-100 rounded-full h-1.5">
                  <div className="h-1.5 rounded-full" style={{ width: `${(r.pillarScores[p.id] / 5) * 100}%`, backgroundColor: p.color }} />
                </div>
                <span className="text-xs font-bold text-slate-700 w-6 text-right">{r.pillarScores[p.id]?.toFixed(1)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Strengths & areas */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={18} className="text-green-500" />
              <h3 className="font-bold text-slate-900">Top 3 Fortalezas</h3>
            </div>
            <div className="space-y-3">
              {r.strengths.map((s, i) => {
                const pillar = PILLARS.find(p => p.id === s.id);
                return (
                  <div key={s.id} className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-green-100 text-green-700 text-xs font-black flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-800">{s.label}</span>
                        <span className="text-sm font-black text-green-600">{s.score.toFixed(1)}</span>
                      </div>
                      <div className="mt-1 bg-slate-100 rounded-full h-1.5">
                        <div className="h-1.5 rounded-full bg-green-400" style={{ width: `${(s.score / 5) * 100}%` }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingDown size={18} className="text-[#E07B20]" />
              <h3 className="font-bold text-slate-900">Áreas de desarrollo</h3>
            </div>
            <div className="space-y-3">
              {r.weaknesses.map((w, i) => (
                <div key={w.id} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-orange-100 text-orange-700 text-xs font-black flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-slate-800">{w.label}</span>
                      <span className="text-sm font-black text-[#E07B20]">{w.score.toFixed(1)}</span>
                    </div>
                    <div className="mt-1 bg-slate-100 rounded-full h-1.5">
                      <div className="h-1.5 rounded-full bg-[#E07B20]" style={{ width: `${(w.score / 5) * 100}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Pillar feedback */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
        <h3 className="font-bold text-slate-900 mb-5">Retroalimentación por pilar</h3>
        <div className="space-y-5">
          {PILLARS.map(p => (
            <div key={p.id} className="border-l-4 pl-4 py-1" style={{ borderColor: p.color }}>
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-bold text-slate-800 text-sm">{p.label}</h4>
                <span className="text-sm font-black" style={{ color: p.color }}>{r.pillarScores[p.id]?.toFixed(1)}/5</span>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">{getPillarFeedback(p.id, r.pillarScores[p.id])}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Development actions */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
        <h3 className="font-bold text-slate-900 mb-4">Acciones de desarrollo recomendadas</h3>
        {r.weaknesses.map(w => (
          <div key={w.id} className="mb-4">
            <p className="text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
              <span className="w-4 h-4 rounded-full" style={{ backgroundColor: PILLARS.find(p => p.id === w.id)?.color }} />
              {w.label}
            </p>
            <ul className="space-y-1.5">
              {getDevelopmentActions(w.id).map((action, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                  <span className="text-[#2B6CC4] font-bold shrink-0 mt-0.5">→</span>
                  {action}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <button
          onClick={onRetake}
          className="flex items-center gap-2 px-8 py-3.5 rounded-xl border-2 border-[#2B6CC4] text-[#2B6CC4] font-bold hover:bg-blue-50 transition"
        >
          <RotateCcw size={14} /> Realizar diagnóstico de nuevo
        </button>
      </div>
    </div>
  );
}
