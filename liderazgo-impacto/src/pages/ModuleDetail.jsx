import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useStorage } from '../hooks/useStorage';
import modules from '../data/modules';
import QuizEngine from '../components/QuizEngine';
import ProgressBar from '../components/ProgressBar';
import {
  BookOpen, Target, CheckCircle, ChevronRight, ChevronLeft,
  Lightbulb, Pencil, Zap, Award, Clock, BarChart3,
} from 'lucide-react';

export default function ModuleDetail({ progressHook, addToast }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const mod = modules.find(m => m.slug === slug);
  const { progress, completeLesson, completeChallenge, recordQuizScore, completeModule } = progressHook;

  const [activeLesson, setActiveLesson] = useState(0);
  const [view, setView] = useState('overview'); // overview | lesson | quiz

  const [exercises, setExercises] = useStorage(`exercises_${mod?.id}`, {});

  if (!mod) {
    navigate('/modulos');
    return null;
  }

  const lessonsDone = mod.lessons.filter(l => progress.completedLessons.includes(`${mod.id}-${l.id}`)).length;
  const modComplete = progress.completedModules.includes(mod.id);
  const quizScore = progress.quizScores[mod.id];
  const allLessonsDone = lessonsDone === mod.lessons.length;

  const handleCompleteLesson = (lessonId) => {
    completeLesson(mod.id, lessonId, addToast);
  };

  const handleCompleteChallenge = (lessonId) => {
    completeChallenge(mod.id, lessonId, addToast);
  };

  const handleQuizComplete = (score) => {
    recordQuizScore(mod.id, score, addToast);
    if (score >= 80 && allLessonsDone && !modComplete) {
      completeModule(mod.id, addToast);
    }
    setView('overview');
  };

  const handleMarkModuleComplete = () => {
    if (!modComplete) completeModule(mod.id, addToast);
  };

  if (view === 'quiz') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8 page-enter">
        <button onClick={() => setView('overview')} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 mb-6 transition">
          <ChevronLeft size={16} /> Volver al módulo
        </button>
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
          <h2 className="text-xl font-black text-slate-900 mb-1">Evaluación del módulo</h2>
          <p className="text-sm text-slate-500 mb-6">{mod.title} · {mod.quiz.length} preguntas · Necesitas 80% para aprobar</p>
          <QuizEngine questions={mod.quiz} onComplete={handleQuizComplete} />
        </div>
      </div>
    );
  }

  if (view === 'lesson') {
    const lesson = mod.lessons[activeLesson];
    const lessonKey = `${mod.id}-${lesson.id}`;
    const isLessonDone = progress.completedLessons.includes(lessonKey);
    const isChallengeKey = `${mod.id}-${lesson.id}`;
    const isChallengedDone = progress.completedChallenges.includes(isChallengeKey);
    const exerciseVal = exercises[lesson.id] || '';

    return (
      <div className="max-w-3xl mx-auto px-4 py-8 page-enter">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => setView('overview')} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition">
            <ChevronLeft size={16} /> {mod.title}
          </button>
          <span className="text-slate-300">/</span>
          <span className="text-sm font-semibold text-slate-700">{lesson.title}</span>
        </div>

        {/* Lesson nav */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {mod.lessons.map((l, i) => {
            const done = progress.completedLessons.includes(`${mod.id}-${l.id}`);
            return (
              <button
                key={l.id}
                onClick={() => setActiveLesson(i)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition shrink-0 ${
                  i === activeLesson
                    ? 'text-white'
                    : done
                    ? 'bg-green-50 text-green-700'
                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                }`}
                style={i === activeLesson ? { backgroundColor: mod.color } : {}}
              >
                {done && <CheckCircle size={11} />}
                Lección {i + 1}
              </button>
            );
          })}
        </div>

        {/* Theory */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${mod.color}15` }}>
              <BookOpen size={16} style={{ color: mod.color }} />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Teoría · 20%</p>
              <h2 className="font-black text-slate-900 text-lg leading-tight">{lesson.title}</h2>
            </div>
          </div>
          <div className="prose prose-sm max-w-none text-slate-700 leading-relaxed text-sm space-y-3">
            {lesson.theory.split('\n\n').map((para, i) => (
              <p key={i} className="leading-relaxed"
                dangerouslySetInnerHTML={{ __html: para.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}
              />
            ))}
          </div>

          {lesson.quote && (
            <div className="mt-5 border-l-4 border-[#2B6CC4] pl-4 bg-blue-50 py-3 rounded-r-xl">
              <p className="text-sm font-semibold text-slate-700 italic">"{lesson.quote.text}"</p>
              <p className="text-xs text-slate-500 mt-1">— {lesson.quote.author}</p>
            </div>
          )}
        </div>

        {/* Exercise */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-[#E07B20]/10 flex items-center justify-center">
              <Pencil size={16} className="text-[#E07B20]" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Práctica · 40%</p>
              <h3 className="font-bold text-slate-900 text-sm">Ejercicio de reflexión</h3>
            </div>
          </div>
          <p className="text-sm text-slate-700 mb-3 leading-relaxed">{lesson.exercise.prompt}</p>
          <textarea
            rows={5}
            value={exerciseVal}
            onChange={e => setExercises(prev => ({ ...prev, [lesson.id]: e.target.value }))}
            placeholder={lesson.exercise.placeholder}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#2B6CC4] focus:outline-none text-sm text-slate-800 resize-none transition-colors"
          />
          <p className="text-xs text-slate-400 mt-2">Tu respuesta se guarda automáticamente.</p>
        </div>

        {/* Challenge */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
              <Target size={16} className="text-green-600" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Aplicación · 40%</p>
              <h3 className="font-bold text-slate-900 text-sm">Reto de implementación</h3>
            </div>
          </div>
          <div className="bg-green-50 rounded-xl p-4">
            <p className="text-sm text-slate-700 leading-relaxed">{lesson.challenge}</p>
          </div>
          <button
            onClick={() => handleCompleteChallenge(lesson.id)}
            disabled={isChallengedDone}
            className={`mt-4 flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
              isChallengedDone
                ? 'bg-green-100 text-green-700 cursor-default'
                : 'bg-green-600 text-white hover:bg-green-700'
            }`}
          >
            {isChallengedDone ? <><CheckCircle size={14} /> Reto completado (+75 XP)</> : 'Marcar reto como completado'}
          </button>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          {!isLessonDone && (
            <button
              onClick={() => handleCompleteLesson(lesson.id)}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm text-white transition"
              style={{ backgroundColor: mod.color }}
            >
              <CheckCircle size={16} /> Completar lección (+50 XP)
            </button>
          )}
          {isLessonDone && (
            <div className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-green-50 text-green-700 font-bold text-sm">
              <CheckCircle size={16} /> Lección completada
            </div>
          )}
          {activeLesson < mod.lessons.length - 1 && (
            <button
              onClick={() => setActiveLesson(activeLesson + 1)}
              className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slate-100 text-slate-700 font-semibold text-sm hover:bg-slate-200 transition"
            >
              Siguiente <ChevronRight size={14} />
            </button>
          )}
        </div>
      </div>
    );
  }

  // Overview
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 page-enter">
      <button onClick={() => navigate('/modulos')} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 mb-6 transition">
        <ChevronLeft size={16} /> Todos los módulos
      </button>

      {/* Header */}
      <div className="rounded-2xl p-6 sm:p-8 text-white mb-6" style={{ backgroundColor: mod.color }}>
        <div className="flex items-start gap-4">
          <div className="text-4xl">{mod.icon}</div>
          <div>
            <p className="text-sm font-semibold opacity-75">Módulo {mod.id}</p>
            <h1 className="text-2xl font-black mt-0.5">{mod.title}</h1>
            <p className="opacity-75 text-sm mt-1">{mod.subtitle}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="flex items-center gap-1 text-xs bg-white/20 px-2.5 py-1 rounded-full">
                <Clock size={11} /> {mod.duration}
              </span>
              <span className="flex items-center gap-1 text-xs bg-white/20 px-2.5 py-1 rounded-full">
                <BookOpen size={11} /> {mod.lessons.length} lecciones
              </span>
              {modComplete && (
                <span className="flex items-center gap-1 text-xs bg-green-400/30 text-green-100 px-2.5 py-1 rounded-full font-bold">
                  <CheckCircle size={11} /> Completado
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="mt-5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs opacity-75">{lessonsDone}/{mod.lessons.length} lecciones</span>
            <span className="text-xs font-bold">{Math.round((lessonsDone / mod.lessons.length) * 100)}%</span>
          </div>
          <ProgressBar value={lessonsDone} max={mod.lessons.length} color="rgba(255,255,255,0.8)" height={6} />
        </div>
      </div>

      {/* Objective */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
        <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
          <Lightbulb size={16} className="text-[#E07B20]" /> Objetivo del módulo
        </h3>
        <p className="text-slate-600 text-sm leading-relaxed">{mod.objective}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {mod.competencies.map(c => (
            <span key={c} className="text-xs px-3 py-1.5 rounded-full font-medium" style={{ backgroundColor: `${mod.color}10`, color: mod.color }}>
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* Lessons */}
      <div className="mb-6">
        <h3 className="font-bold text-slate-900 mb-3">Lecciones</h3>
        <div className="space-y-3">
          {mod.lessons.map((l, i) => {
            const done = progress.completedLessons.includes(`${mod.id}-${l.id}`);
            return (
              <button
                key={l.id}
                onClick={() => { setActiveLesson(i); setView('lesson'); }}
                className="w-full flex items-center gap-4 bg-white rounded-2xl border border-slate-200 p-4 text-left hover:border-slate-300 hover:shadow-sm transition"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${done ? 'bg-green-100' : ''}`}
                  style={!done ? { backgroundColor: `${mod.color}10` } : {}}>
                  {done
                    ? <CheckCircle size={20} className="text-green-500" />
                    : <span className="text-sm font-black" style={{ color: mod.color }}>{i + 1}</span>}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-slate-800 text-sm">{l.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">Teoría · Práctica · Aplicación</p>
                </div>
                <ChevronRight size={16} className="text-slate-300 shrink-0" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Quiz */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2B6CC4]/10 flex items-center justify-center">
              <BarChart3 size={18} className="text-[#2B6CC4]" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Evaluación del módulo</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {mod.quiz.length} preguntas · Mínimo 80% para aprobar
                {quizScore !== undefined && ` · Tu score: ${quizScore}%`}
              </p>
            </div>
          </div>
          <button
            onClick={() => setView('quiz')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition"
            style={{ backgroundColor: `${mod.color}15`, color: mod.color }}
          >
            {quizScore !== undefined ? <><RotateCcwIcon /> Reintentar</> : <><ChevronRight size={14} /> Tomar evaluación</>}
          </button>
        </div>
      </div>

      {/* Complete module */}
      {allLessonsDone && !modComplete && (
        <div className="bg-gradient-to-r from-[#2B6CC4] to-[#4A9AE8] rounded-2xl p-6 text-white">
          <div className="flex items-center gap-3 mb-3">
            <Award size={24} />
            <h3 className="font-bold text-lg">¡Módulo listo para completar!</h3>
          </div>
          <p className="text-sm opacity-90 mb-4">Has completado todas las lecciones. Marca el módulo como completado para obtener tu insignia y puntos XP.</p>
          <button
            onClick={handleMarkModuleComplete}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-[#2B6CC4] font-bold text-sm hover:shadow-md transition"
          >
            <Zap size={14} /> Completar módulo (+300 XP)
          </button>
        </div>
      )}

      {modComplete && (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center">
          <CheckCircle size={32} className="text-green-500 mx-auto mb-2" />
          <h3 className="font-bold text-green-800">Módulo completado</h3>
          <p className="text-sm text-green-600 mt-1">¡Excelente trabajo! Has ganado la insignia de este módulo.</p>
        </div>
      )}
    </div>
  );
}

function RotateCcwIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}
