import { PILLARS, ASSESSMENT_RESULT_LEVELS } from './constants';

export function calculatePillarScores(answers) {
  const scores = {};
  PILLARS.forEach(p => {
    const pillarAnswers = Object.entries(answers)
      .filter(([qId]) => {
        const id = parseInt(qId);
        const pillarMap = {
          autoliderazgo: [1, 2, 3, 4, 5, 6, 7, 8],
          influencia: [9, 10, 11, 12, 13, 14, 15, 16],
          ejecucion: [17, 18, 19, 20, 21, 22, 23, 24],
          cultura: [25, 26, 27, 28, 29, 30, 31, 32],
          legado: [33, 34, 35, 36, 37, 38, 39, 40],
        };
        return pillarMap[p.id]?.includes(id);
      })
      .map(([, v]) => v);

    const avg = pillarAnswers.length > 0
      ? pillarAnswers.reduce((a, b) => a + b, 0) / pillarAnswers.length
      : 0;
    scores[p.id] = parseFloat(avg.toFixed(2));
  });
  return scores;
}

export function getOverallScore(pillarScores) {
  const vals = Object.values(pillarScores);
  return vals.length > 0
    ? parseFloat((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2))
    : 0;
}

export function getResultLevel(overallScore) {
  return ASSESSMENT_RESULT_LEVELS.find(
    l => overallScore >= l.minScore && overallScore <= l.maxScore
  ) || ASSESSMENT_RESULT_LEVELS[0];
}

export function getTopStrengths(pillarScores, n = 3) {
  return Object.entries(pillarScores)
    .sort(([, a], [, b]) => b - a)
    .slice(0, n)
    .map(([id, score]) => ({ id, score, label: PILLARS.find(p => p.id === id)?.label }));
}

export function getWeakestAreas(pillarScores, n = 2) {
  return Object.entries(pillarScores)
    .sort(([, a], [, b]) => a - b)
    .slice(0, n)
    .map(([id, score]) => ({ id, score, label: PILLARS.find(p => p.id === id)?.label }));
}

const PILLAR_FEEDBACK = {
  autoliderazgo: {
    high: 'Demuestras una sólida base de autoliderazgo. Tu autoconciencia, disciplina personal y alineación con tus valores son activos poderosos. Sigue cultivando la reflexión intencional y ampliando tu capacidad de influir desde adentro hacia afuera.',
    mid: 'Tienes conciencia de la importancia del autoliderazgo, pero existen oportunidades de profundizar. Considera establecer rutinas de reflexión más consistentes, desarrollar sistemas de accountability personal y clarificar tus valores como ancla de tus decisiones.',
    low: 'El autoliderazgo es la base de todo liderazgo efectivo. Te invitamos a hacer de este pilar tu prioridad: desarrolla hábitos de reflexión diaria, busca retroalimentación honesta sobre tu impacto y trabaja en alinear tus comportamientos con tus valores declarados.',
  },
  influencia: {
    high: 'Tu capacidad de influir es uno de tus grandes activos como líder. Construyes confianza de manera natural, comunicas con claridad y generas compromisos genuinos. Continúa desarrollando esta fortaleza expandiendo tu radio de influencia más allá de tu equipo directo.',
    mid: 'Tienes influencia con algunas personas de tu entorno, pero hay oportunidad de ampliarla. Enfócate en escuchar más activamente, dar retroalimentación de forma más consistente y construir relaciones más profundas con los miembros de tu equipo.',
    low: 'La influencia es una habilidad que se desarrolla de manera intencional. Te recomendamos comenzar por construir relaciones más genuinas: conoce las motivaciones individuales de cada miembro de tu equipo, practica la escucha activa y modela los comportamientos que esperas ver.',
  },
  ejecucion: {
    high: 'Eres un líder que convierte intención en resultados de manera consistente. Tu capacidad de establecer metas claras, delegar estratégicamente y dar seguimiento disciplinado es un diferenciador clave. Considera ahora cómo puedes transferir estos sistemas a tu equipo para multiplicar el impacto.',
    mid: 'Tienes capacidad de ejecución, pero la consistencia puede mejorar. Revisa tus sistemas de seguimiento, la claridad de las metas que estableces y la calidad de tu delegación. Una reunión de accountability semanal puede transformar la productividad de tu equipo.',
    low: 'La ejecución disciplinada requiere sistemas, no solo esfuerzo. Te invitamos a enfocarte en clarificar las metas de tu equipo (usando criterios SMART), establecer KPIs relevantes y crear un ritmo cadenciado de seguimiento para convertir compromisos en resultados.',
  },
  cultura: {
    high: 'Eres un arquitecto cultural consciente. Cuidas activamente el ambiente de tu equipo, modelas los valores que promueves y creas condiciones de seguridad psicológica y colaboración. Este activo es difícil de replicar y será parte central de tu legado.',
    mid: 'Tienes sensibilidad cultural, pero hay espacio para ser más intencional. Reflexiona sobre qué comportamientos se toleran en tu equipo que no debieran, y cómo tu propia conducta moldea la cultura diariamente. Los rituales culturales consistentes hacen la diferencia.',
    low: 'La cultura de tu equipo se está formando, con o sin tu guía intencional. Te invitamos a tomar las riendas: define los 3-5 comportamientos clave que quieres ver, modélalos tú primero, reconoce públicamente cuando ocurren y aborda directamente cuando no.',
  },
  legado: {
    high: 'Tu perspectiva de legado es una fortaleza distintiva. Piensas más allá del corto plazo, inviertes en el desarrollo de otros líderes y tu impacto trasciende tu área de responsabilidad directa. Estás construyendo algo que durará más allá de tu posición actual.',
    mid: 'Tienes conciencia del impacto que quieres dejar, pero las acciones concretas de legado pueden ser más consistentes. Define quién será tu sucesor, programa conversaciones de desarrollo con tu equipo y pregúntate regularmente: "¿Estoy formando líderes o generando dependencia?"',
    low: 'El pensamiento de legado es una dimensión del liderazgo que frecuentemente se descuida por la presión del día a día. Te invitamos a comenzar con una sola acción: elige a una persona de alto potencial en tu equipo y comprométete a mentorearla de manera intencional durante los próximos 90 días.',
  },
};

export function getPillarFeedback(pillarId, score) {
  const feedback = PILLAR_FEEDBACK[pillarId];
  if (!feedback) return '';
  if (score >= 4.0) return feedback.high;
  if (score >= 2.5) return feedback.mid;
  return feedback.low;
}

const DEVELOPMENT_ACTIONS = {
  autoliderazgo: [
    'Practica reflexión diaria de 10 minutos: ¿Qué fue bien hoy? ¿Qué haría diferente? ¿Qué aprendí?',
    'Solicita retroalimentación 360° formal a tu equipo, pares y jefe en los próximos 30 días.',
    'Define y escribe tus 5 valores fundamentales de liderazgo y revísalos semanalmente.',
  ],
  influencia: [
    'Agenda conversaciones 1:1 semanales de 20 minutos con cada miembro directo de tu equipo.',
    'Practica el modelo SBI para dar retroalimentación en al menos 2 situaciones por semana.',
    'Lee "Los 5 Niveles de Liderazgo" de John C. Maxwell y mapea en qué nivel estás con cada persona de tu equipo.',
  ],
  ejecucion: [
    'Define una Meta Crucialmente Importante para tu equipo para los próximos 30 días en formato SMART.',
    'Implementa una "Reunión de Accountability Semanal" de 20 minutos con tu equipo.',
    'Crea un tablero visual (físico o digital) con los KPIs más importantes de tu área, visible para el equipo.',
  ],
  cultura: [
    'Identifica un comportamiento cultural negativo en tu equipo y abórdalo directamente esta semana.',
    'Crea un ritual cultural semanal: reconocimiento, aprendizajes compartidos o reflexión de valores.',
    'Lee "Las 5 Disfunciones de un Equipo" de Patrick Lencioni y evalúa a tu equipo en cada disfunción.',
  ],
  legado: [
    'Identifica a la persona con mayor potencial en tu equipo y comprométete a mentorearla 1 hora por semana.',
    'Escribe tu "Declaración de Legado": qué quieres que las personas digan de ti como líder en 10 años.',
    'Diseña un Plan de Sucesión básico para tu rol: ¿quién podría asumir tus responsabilidades? ¿qué necesita desarrollar?',
  ],
};

export function getDevelopmentActions(pillarId) {
  return DEVELOPMENT_ACTIONS[pillarId] || [];
}
