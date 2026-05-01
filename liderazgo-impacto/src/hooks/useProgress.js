import { useStorage } from './useStorage';
import { LEVELS, XP_REWARDS } from '../utils/constants';
import badges from '../data/badges';
import modules from '../data/modules';

const INITIAL_PROGRESS = {
  xp: 0,
  completedLessons: [],   // ["moduleId-lessonId", ...]
  completedModules: [],   // [moduleId, ...]
  completedChallenges: [], // ["moduleId-lessonId", ...]
  quizScores: {},          // { "moduleId": score }
  earnedBadges: [],        // [badgeId, ...]
  assessmentDone: false,
  loginStreak: 0,
  lastLoginDate: null,
  streakBadgeEarned: false,
};

export function useProgress() {
  const [progress, setProgress] = useStorage('liderazgo_progress', INITIAL_PROGRESS);

  const getCurrentLevel = (xp) => {
    for (let i = LEVELS.length - 1; i >= 0; i--) {
      if (xp >= LEVELS[i].minXP) return LEVELS[i];
    }
    return LEVELS[0];
  };

  const getNextLevel = (xp) => {
    const current = getCurrentLevel(xp);
    const idx = LEVELS.findIndex(l => l.name === current.name);
    return idx < LEVELS.length - 1 ? LEVELS[idx + 1] : null;
  };

  const getLevelProgress = (xp) => {
    const current = getCurrentLevel(xp);
    const next = getNextLevel(xp);
    if (!next) return 100;
    const range = next.minXP - current.minXP;
    const earned = xp - current.minXP;
    return Math.min(100, Math.round((earned / range) * 100));
  };

  const awardXP = (amount, toastFn) => {
    setProgress(prev => {
      const newXP = prev.xp + amount;
      if (toastFn) toastFn(`+${amount} XP`, 'xp');
      return { ...prev, xp: newXP };
    });
  };

  const earnBadge = (badgeId, toastFn) => {
    setProgress(prev => {
      if (prev.earnedBadges.includes(badgeId)) return prev;
      const badge = badges.find(b => b.id === badgeId);
      if (toastFn && badge) toastFn(`¡Insignia: ${badge.name}!`, 'badge');
      return { ...prev, earnedBadges: [...prev.earnedBadges, badgeId] };
    });
  };

  const completeLesson = (moduleId, lessonId, toastFn) => {
    const key = `${moduleId}-${lessonId}`;
    if (progress.completedLessons.includes(key)) return;

    setProgress(prev => {
      const newCompleted = [...prev.completedLessons, key];
      const newXP = prev.xp + XP_REWARDS.COMPLETE_LESSON;
      const newBadges = [...prev.earnedBadges];

      if (!prev.earnedBadges.includes('primer_paso')) {
        newBadges.push('primer_paso');
        if (toastFn) toastFn('¡Insignia: Primer Paso!', 'badge');
      }

      if (toastFn) toastFn(`+${XP_REWARDS.COMPLETE_LESSON} XP`, 'xp');

      return { ...prev, completedLessons: newCompleted, xp: newXP, earnedBadges: newBadges };
    });
  };

  const completeChallenge = (moduleId, lessonId, toastFn) => {
    const key = `${moduleId}-${lessonId}`;
    if (progress.completedChallenges.includes(key)) return;
    setProgress(prev => {
      if (toastFn) toastFn(`+${XP_REWARDS.COMPLETE_CHALLENGE} XP`, 'xp');
      return {
        ...prev,
        completedChallenges: [...prev.completedChallenges, key],
        xp: prev.xp + XP_REWARDS.COMPLETE_CHALLENGE,
      };
    });
  };

  const recordQuizScore = (moduleId, score, toastFn) => {
    setProgress(prev => {
      const newScores = { ...prev.quizScores, [moduleId]: score };
      let newXP = prev.xp;
      let newBadges = [...prev.earnedBadges];

      if (score >= 80) {
        newXP += XP_REWARDS.PASS_QUIZ;
        if (toastFn) toastFn(`+${XP_REWARDS.PASS_QUIZ} XP — ¡Aprobado!`, 'xp');
      }

      if (score === 100 && !prev.earnedBadges.includes('perfeccion')) {
        newBadges.push('perfeccion');
        if (toastFn) toastFn('¡Insignia: Perfección!', 'badge');
      }

      return { ...prev, quizScores: newScores, xp: newXP, earnedBadges: newBadges };
    });
  };

  const completeModule = (moduleId, toastFn) => {
    if (progress.completedModules.includes(moduleId)) return;
    const mod = modules.find(m => m.id === moduleId);

    setProgress(prev => {
      const newCompleted = [...prev.completedModules, moduleId];
      let newXP = prev.xp + XP_REWARDS.COMPLETE_MODULE;
      let newBadges = [...prev.earnedBadges];

      if (mod?.badgeId && !prev.earnedBadges.includes(mod.badgeId)) {
        newBadges.push(mod.badgeId);
        if (toastFn) toastFn(`¡Insignia: ${badges.find(b => b.id === mod.badgeId)?.name}!`, 'badge');
      }

      if (newCompleted.length === modules.length && !prev.earnedBadges.includes('transformador')) {
        newBadges.push('transformador');
        if (toastFn) toastFn('¡Insignia: Transformador!', 'badge');
      }

      if (toastFn) toastFn(`+${XP_REWARDS.COMPLETE_MODULE} XP — Módulo completado`, 'xp');

      return { ...prev, completedModules: newCompleted, xp: newXP, earnedBadges: newBadges };
    });
  };

  const completeAssessment = (toastFn) => {
    setProgress(prev => {
      if (prev.assessmentDone) return prev;
      let newBadges = [...prev.earnedBadges];
      if (!prev.earnedBadges.includes('evaluacion_completa')) {
        newBadges.push('evaluacion_completa');
        if (toastFn) toastFn('¡Insignia: Evaluación Completa!', 'badge');
      }
      if (toastFn) toastFn(`+${XP_REWARDS.COMPLETE_ASSESSMENT} XP`, 'xp');
      return { ...prev, assessmentDone: true, xp: prev.xp + XP_REWARDS.COMPLETE_ASSESSMENT, earnedBadges: newBadges };
    });
  };

  const updateLoginStreak = (toastFn) => {
    const today = new Date().toDateString();
    if (progress.lastLoginDate === today) return;

    setProgress(prev => {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      const isConsecutive = prev.lastLoginDate === yesterday;
      const newStreak = isConsecutive ? prev.loginStreak + 1 : 1;
      let newBadges = [...prev.earnedBadges];

      if (newStreak >= 5 && !prev.earnedBadges.includes('comprometido')) {
        newBadges.push('comprometido');
        if (toastFn) toastFn('¡Insignia: Comprometido!', 'badge');
      }

      return { ...prev, loginStreak: newStreak, lastLoginDate: today, earnedBadges: newBadges };
    });
  };

  const getOverallProgress = () => {
    const totalLessons = modules.reduce((acc, m) => acc + m.lessons.length, 0);
    const completedLessons = progress.completedLessons.length;
    return totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
  };

  return {
    progress,
    setProgress,
    getCurrentLevel: () => getCurrentLevel(progress.xp),
    getNextLevel: () => getNextLevel(progress.xp),
    getLevelProgress: () => getLevelProgress(progress.xp),
    getOverallProgress,
    awardXP,
    earnBadge,
    completeLesson,
    completeChallenge,
    recordQuizScore,
    completeModule,
    completeAssessment,
    updateLoginStreak,
  };
}
