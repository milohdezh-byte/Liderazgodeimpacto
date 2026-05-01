import { useState } from 'react';
import { CheckCircle, XCircle, ChevronRight, RotateCcw } from 'lucide-react';

export default function QuizEngine({ questions, onComplete }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);

  const q = questions[current];
  const total = questions.length;

  const handleSelect = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
  };

  const handleNext = () => {
    const newAnswers = [...answers, { question: q.question, selected, correct: q.correct }];
    if (current + 1 < total) {
      setAnswers(newAnswers);
      setCurrent(current + 1);
      setSelected(null);
    } else {
      setAnswers(newAnswers);
      setShowResult(true);
    }
  };

  const handleRetry = () => {
    setCurrent(0);
    setSelected(null);
    setAnswers([]);
    setShowResult(false);
  };

  if (showResult) {
    const correct = answers.filter(a => a.selected === a.correct).length;
    const score = Math.round((correct / total) * 100);
    const passed = score >= 80;

    return (
      <div className="text-center py-6">
        <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-black ${
          passed ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'
        }`}>
          {score}%
        </div>
        <h3 className={`text-xl font-bold mb-1 ${passed ? 'text-green-700' : 'text-red-600'}`}>
          {passed ? '¡Excelente!' : 'Sigue intentando'}
        </h3>
        <p className="text-slate-500 text-sm mb-6">
          {correct} de {total} respuestas correctas
          {passed ? ' — Módulo aprobado.' : ' — Necesitas 80% para aprobar.'}
        </p>

        <div className="text-left space-y-3 mb-6">
          {answers.map((a, i) => (
            <div key={i} className={`flex items-start gap-3 p-3 rounded-xl text-sm ${
              a.selected === a.correct ? 'bg-green-50' : 'bg-red-50'
            }`}>
              {a.selected === a.correct
                ? <CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5" />
                : <XCircle size={16} className="text-red-500 shrink-0 mt-0.5" />
              }
              <div>
                <p className="font-medium text-slate-800">{a.question}</p>
                {a.selected !== a.correct && (
                  <p className="text-green-700 text-xs mt-1">
                    Correcto: {questions[i].options[a.correct]}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 justify-center">
          {!passed && (
            <button onClick={handleRetry} className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50 transition">
              <RotateCcw size={14} />
              Reintentar
            </button>
          )}
          <button
            onClick={() => onComplete(score)}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#2B6CC4] text-white text-sm font-semibold hover:bg-[#2460ad] transition"
          >
            {passed ? 'Continuar' : 'Ver Módulo'}
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Progress */}
      <div className="flex items-center justify-between mb-6">
        <span className="text-xs text-slate-400 font-medium">{current + 1} / {total}</span>
        <div className="flex gap-1.5">
          {questions.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i < current ? 'w-6 bg-[#2B6CC4]' : i === current ? 'w-6 bg-[#4A9AE8]' : 'w-3 bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>

      <p className="text-slate-800 font-semibold text-base leading-snug mb-5">{q.question}</p>

      <div className="space-y-2.5 mb-6">
        {q.options.map((opt, i) => {
          let cls = 'border-slate-200 text-slate-700 hover:border-[#2B6CC4] hover:bg-blue-50 cursor-pointer';
          if (selected !== null) {
            if (i === q.correct) cls = 'border-green-500 bg-green-50 text-green-800';
            else if (i === selected) cls = 'border-red-400 bg-red-50 text-red-700';
            else cls = 'border-slate-200 text-slate-400';
          }
          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              disabled={selected !== null}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all text-left ${cls}`}
            >
              <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs font-bold shrink-0">
                {String.fromCharCode(65 + i)}
              </span>
              {opt}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <button
          onClick={handleNext}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#2B6CC4] text-white font-semibold text-sm hover:bg-[#2460ad] transition"
        >
          {current + 1 < total ? 'Siguiente pregunta' : 'Ver resultados'}
          <ChevronRight size={16} />
        </button>
      )}
    </div>
  );
}
