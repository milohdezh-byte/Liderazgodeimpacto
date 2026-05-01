export const BRAND = {
  blue: '#2B6CC4',
  blueLight: '#4A9AE8',
  orange: '#E07B20',
  dark: '#0F1B2D',
  surface: '#F8FAFD',
};

export const XP_REWARDS = {
  COMPLETE_LESSON: 50,
  PASS_QUIZ: 100,
  COMPLETE_ASSESSMENT: 200,
  COMPLETE_MODULE: 300,
  COMPLETE_CHALLENGE: 75,
};

export const LEVELS = [
  { name: 'Líder en Formación', minXP: 0, maxXP: 500, color: '#94a3b8' },
  { name: 'Líder Emergente', minXP: 501, maxXP: 1500, color: '#4A9AE8' },
  { name: 'Líder Funcional', minXP: 1501, maxXP: 3000, color: '#2B6CC4' },
  { name: 'Líder de Impacto', minXP: 3001, maxXP: 5000, color: '#E07B20' },
  { name: 'Líder Transformador', minXP: 5001, maxXP: Infinity, color: '#9333ea' },
];

export const ASSESSMENT_RESULT_LEVELS = [
  { label: 'Líder en Desarrollo', minScore: 0, maxScore: 2.4, color: '#f59e0b', bg: '#fef3c7' },
  { label: 'Líder Funcional', minScore: 2.5, maxScore: 3.4, color: '#3b82f6', bg: '#dbeafe' },
  { label: 'Líder de Impacto', minScore: 3.5, maxScore: 4.2, color: '#2B6CC4', bg: '#eff6ff' },
  { label: 'Líder Transformador', minScore: 4.3, maxScore: 5.0, color: '#7c3aed', bg: '#f5f3ff' },
];

export const PILLARS = [
  { id: 'autoliderazgo', label: 'Autoliderazgo', color: '#2B6CC4' },
  { id: 'influencia', label: 'Influencia', color: '#4A9AE8' },
  { id: 'ejecucion', label: 'Ejecución', color: '#E07B20' },
  { id: 'cultura', label: 'Cultura', color: '#10b981' },
  { id: 'legado', label: 'Legado', color: '#8b5cf6' },
];
