const modules = [
  {
    id: 1,
    slug: 'autoliderazgo',
    title: 'Autoliderazgo',
    subtitle: 'La base del liderazgo',
    duration: '4 horas',
    objective: 'Desarrollar la capacidad de liderarse a uno mismo con disciplina, autoconciencia y propósito, como fundamento de todo liderazgo efectivo.',
    competencies: ['Autoconciencia', 'Disciplina personal', 'Gestión emocional', 'Accountability'],
    badgeId: 'autoconocimiento',
    color: '#2B6CC4',
    icon: '🧠',
    lessons: [
      {
        id: 1,
        title: 'Conócete para liderarte',
        theory: `El autoliderazgo comienza con la autoconciencia: la capacidad de verse a uno mismo con claridad —fortalezas, limitaciones, valores, motivaciones y el impacto que uno tiene en otros. Sin autoconciencia, el líder opera en piloto automático, repitiendo patrones que limitan su crecimiento y el de su equipo.

La investigación de Tasha Eurich muestra que aunque el 95% de las personas cree ser autoconsciente, solo el 10-15% realmente lo es. La brecha entre cómo nos vemos y cómo nos ven los demás es una fuente constante de conflictos y oportunidades perdidas.

Los líderes de alto impacto practican la reflexión intencional: preguntan "¿qué?" en lugar de "¿por qué?", buscan retroalimentación honesta y desarrollan la capacidad de observarse en acción sin juzgarse.`,
        quote: { text: 'Conocerse a uno mismo es el comienzo de toda sabiduría.', author: 'Aristóteles' },
        exercise: {
          prompt: 'Describe tres situaciones recientes en las que tu reacción emocional afectó (positiva o negativamente) una decisión que tomaste. ¿Qué patrón observas? ¿Qué habrías hecho diferente?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'Esta semana, pide retroalimentación genuina a tres personas de confianza (un colega, un colaborador y tu jefe directo) sobre cuál es tu mayor fortaleza como líder y cuál es tu principal área de mejora. Registra lo que escuches sin defenderte.',
      },
      {
        id: 2,
        title: 'Disciplina, hábitos y rendición de cuentas',
        theory: `La disciplina es el puente entre la intención y el resultado. Los líderes más efectivos no dependen de la motivación —que es volátil— sino de sistemas y hábitos que garantizan la consistencia. James Clear lo resume en "Atomic Habits": los hábitos son el 1% de mejora diaria que, compuesto en el tiempo, genera transformaciones extraordinarias.

El accountability personal —la rendición de cuentas ante uno mismo— es el músculo que diferencia a los líderes que crecen de los que se estancan. Significa asumir plena responsabilidad sobre los resultados sin buscar justificaciones externas, pero también sin caer en la autocrítica destructiva.

Stephen Covey identificó en los hábitos de personas altamente efectivas que el primer hábito es "ser proactivo": tomar responsabilidad por tu vida, actuar desde tu círculo de influencia y resistir la tentación de culpar el contexto.`,
        quote: { text: 'La disciplina es elegir entre lo que quieres ahora y lo que más quieres.', author: 'Abraham Lincoln' },
        exercise: {
          prompt: 'Identifica un compromiso que hayas roto contigo mismo en los últimos 30 días. ¿Cuál fue la causa real? ¿Qué sistema o estructura necesitas crear para que ese compromiso sea sostenible?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'Define un hábito de alto impacto para tu rol de líder (ej: revisar tus prioridades cada mañana durante 10 minutos). Comprométete a practicarlo todos los días durante 21 días consecutivos. Registra los resultados.',
      },
      {
        id: 3,
        title: 'Propósito, valores y toma de decisiones',
        theory: `Los líderes de impacto toman decisiones desde sus valores, no desde el miedo o la presión del momento. Tener claridad sobre tu propósito personal —el "por qué" profundo de lo que haces— es el ancla que permite mantener el rumbo en tiempos de turbulencia.

Jim Collins describe en "Good to Great" que los líderes de Nivel 5 poseen una humildad personal genuina combinada con una voluntad profesional feroz. Esa combinación es posible cuando el líder tiene claridad absoluta sobre lo que valora y hacia dónde va.

La toma de decisiones ética requiere un marco de referencia interno: no basta con saber qué es legal o conveniente; el líder de impacto se pregunta "¿podría defender esta decisión públicamente? ¿está alineada con quien quiero ser?".`,
        quote: { text: 'Las personas no nos siguen por lo que hacemos, nos siguen por lo que somos.', author: 'John C. Maxwell' },
        exercise: {
          prompt: 'Escribe tus 5 valores fundamentales como líder. Para cada uno, describe una situación concreta donde hayas tomado una decisión difícil que fuera consistente con ese valor. ¿Qué te costó? ¿Qué ganaste?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'Crea tu "Declaración de Liderazgo Personal": en máximo 5 oraciones, describe quién quieres ser como líder, qué valores guían tus decisiones y qué impacto quieres generar en tu equipo y organización.',
      },
    ],
    quiz: [
      { question: '¿Qué porcentaje de personas es realmente autoconsciente según la investigación de Tasha Eurich?', options: ['50-60%', '30-40%', '10-15%', '70-80%'], correct: 2 },
      { question: '¿Cuál es el primer hábito de las personas altamente efectivas según Stephen Covey?', options: ['Comenzar con el fin en mente', 'Ser proactivo', 'Primero lo primero', 'Pensar en ganar-ganar'], correct: 1 },
      { question: '¿Cuál es la combinación que define a los líderes de Nivel 5 según Jim Collins?', options: ['Inteligencia alta + carisma', 'Humildad personal + voluntad profesional feroz', 'Experiencia técnica + habilidades sociales', 'Visión clara + ejecución perfecta'], correct: 1 },
      { question: 'Según James Clear, ¿cuál es la clave del cambio de hábitos sostenible?', options: ['Motivación intensa y constante', 'Fuerza de voluntad excepcional', 'Mejoras del 1% acumuladas diariamente', 'Establecer metas muy ambiciosas'], correct: 2 },
      { question: 'El accountability personal se refiere a:', options: ['Culpar a otros por los resultados negativos', 'Asumir responsabilidad total por tus resultados sin justificaciones externas', 'Reportar tus avances a tu jefe regularmente', 'Medir el desempeño de tu equipo'], correct: 1 },
    ],
  },
  {
    id: 2,
    slug: 'influencia',
    title: 'Influencia',
    subtitle: 'Liderando sin autoridad formal',
    duration: '4 horas',
    objective: 'Desarrollar la capacidad de influir, inspirar y movilizar a otros a través de la confianza, la comunicación y el ejemplo, más allá de la autoridad jerárquica.',
    competencies: ['Construcción de confianza', 'Comunicación persuasiva', 'Empatía', 'Credibilidad'],
    badgeId: 'influenciador',
    color: '#4A9AE8',
    icon: '⚡',
    lessons: [
      {
        id: 1,
        title: 'Los 5 Niveles de Liderazgo de Maxwell',
        theory: `John C. Maxwell propone que el liderazgo no es una posición sino un proceso que se construye nivel a nivel. Los 5 Niveles son:

**Nivel 1 – Posición:** La gente te sigue porque tiene que hacerlo. Es el piso del liderazgo, no el techo.
**Nivel 2 – Permiso:** La gente te sigue porque quiere. Se construye sobre relaciones genuinas.
**Nivel 3 – Producción:** La gente te sigue por tus resultados. Tu efectividad personal genera credibilidad.
**Nivel 4 – Desarrollo de personas:** La gente te sigue por lo que haces por ellos. Inviertes en su crecimiento.
**Nivel 5 – Pináculo:** La gente te sigue por lo que eres y representas. Tu legado habla.

La mayoría de los líderes corporativos operan en Nivel 1-2. Los líderes de impacto trabajan conscientemente para subir a Nivel 3 y 4, construyendo influencia que trasciende su cargo.`,
        quote: { text: 'El liderazgo no es sobre ser el que manda, sino sobre cuidar a los que están a tu cargo.', author: 'Simon Sinek' },
        exercise: {
          prompt: '¿En qué nivel del modelo de Maxwell crees que te encuentras actualmente con cada uno de los miembros clave de tu equipo? ¿Qué acciones específicas te llevarían al siguiente nivel con cada persona?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'Identifica a un colaborador con quien tengas una relación de "Nivel 1" (solo posición). Esta semana, programa una conversación 1:1 de 20 minutos para conocer genuinamente sus motivaciones, aspiraciones y retos. Sin agenda de trabajo.',
      },
      {
        id: 2,
        title: 'Construyendo confianza y credibilidad',
        theory: `Stephen M.R. Covey, en "La Velocidad de la Confianza", demuestra que la confianza no es solo un valor soft: es una variable económica. Los equipos de alta confianza ejecutan más rápido, con menos fricción y mejores resultados.

La confianza tiene dos dimensiones: carácter (integridad + intención) y competencia (capacidad + resultados). Para ser creíble, un líder necesita ambas. Un líder muy capaz pero deshonesto genera desconfianza. Uno con excelente carácter pero incompetente genera lástima, no confianza.

Las conductas que construyen confianza de forma consistente incluyen: hablar directo, crear transparencia, corregir errores, mostrar lealtad, generar resultados y practicar accountability. La confianza se construye en años y se destruye en minutos.`,
        quote: { text: 'La confianza es la pegadura de la vida. Es el ingrediente más esencial en la comunicación efectiva.', author: 'Stephen R. Covey' },
        exercise: {
          prompt: 'Califica del 1 al 10 tu nivel de confianza con cada miembro clave de tu equipo. Para los que califiques por debajo de 7, identifica: ¿qué comportamiento tuyo está limitando esa confianza? ¿qué acción concreta puedes tomar esta semana?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'Elige una situación en la que habitualmente retienes información "por conveniencia". Esta semana, practica la transparencia radical: comparte esa información con tu equipo y observa el impacto en la dinámica de confianza.',
      },
      {
        id: 3,
        title: 'Influencia, empatía y retroalimentación',
        theory: `La influencia real nace de la empatía: la capacidad de ponerse genuinamente en el lugar del otro, entender su perspectiva y actuar con esa comprensión. No se trata de estar de acuerdo con todo, sino de validar la experiencia del otro antes de presentar la propia.

Daniel Goleman identificó la empatía como una de las competencias clave de la inteligencia emocional en el liderazgo. Los líderes empáticos generan equipos más comprometidos, retienen mejor al talento y navegan conflictos de manera más efectiva.

La retroalimentación es el combustible del crecimiento. El modelo SBI (Situación-Comportamiento-Impacto) permite dar feedback específico, no-personal y orientado al futuro. La clave: separar el comportamiento (lo que hizo) de la persona (quién es).`,
        quote: { text: 'Antes de intentar convencer a alguien, primero necesitas entenderlo.', author: 'John C. Maxwell' },
        exercise: {
          prompt: 'Piensa en una conversación difícil que hayas tenido recientemente con un colaborador. Ahora escríbela desde la perspectiva de esa persona: ¿qué sentía? ¿qué necesitaba escuchar? ¿cómo percibió tu comunicación?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'Practica el modelo SBI con al menos dos personas esta semana: una retroalimentación positiva y una de mejora. Observa la diferencia en la recepción comparado con tu forma habitual de dar feedback.',
      },
    ],
    quiz: [
      { question: '¿En qué nivel del modelo de Maxwell la gente te sigue porque QUIERE, basado en la relación?', options: ['Nivel 1 - Posición', 'Nivel 2 - Permiso', 'Nivel 3 - Producción', 'Nivel 4 - Desarrollo'], correct: 1 },
      { question: 'Según Covey, la confianza tiene dos dimensiones:', options: ['Autoridad y responsabilidad', 'Carácter y competencia', 'Experiencia y resultados', 'Visión y ejecución'], correct: 1 },
      { question: '¿Qué significa el modelo SBI para retroalimentación?', options: ['Sistema-Beneficio-Impacto', 'Situación-Comportamiento-Impacto', 'Seguimiento-Base-Indicadores', 'Sujeto-Brecha-Intervención'], correct: 1 },
      { question: '¿Cuál es la afirmación correcta sobre la confianza según Covey?', options: ['Es solo un valor emocional sin impacto económico', 'Los equipos de alta confianza ejecutan más rápido con menos fricción', 'La confianza depende solo del carácter, no de la competencia', 'La confianza se construye igual para todos'], correct: 1 },
      { question: 'Un líder con excelente carácter pero sin competencia genera:', options: ['Confianza total', 'Lástima, no confianza', 'Respeto incondicional', 'Influencia a largo plazo'], correct: 1 },
    ],
  },
  {
    id: 3,
    slug: 'comunicacion',
    title: 'Comunicación de Impacto',
    subtitle: 'El lenguaje del líder',
    duration: '4 horas',
    objective: 'Desarrollar habilidades de comunicación ejecutiva que generen claridad, alineación y compromiso en equipos y organizaciones.',
    competencies: ['Comunicación ejecutiva', 'Presentaciones de alto impacto', 'Escucha activa', 'Narrativa de liderazgo'],
    badgeId: 'comunicador_elite',
    color: '#E07B20',
    icon: '🎯',
    lessons: [
      {
        id: 1,
        title: 'El lenguaje que moviliza personas',
        theory: `Los líderes comunican en promedio el 70-80% de su tiempo. Sin embargo, pocas organizaciones invierten en desarrollar esta habilidad de manera sistemática. La comunicación de liderazgo no es solo transmitir información: es crear significado, generar compromisos y movilizar acción.

Simon Sinek popularizó el concepto del "Círculo Dorado": los líderes que inspiran comienzan con el ¿POR QUÉ?, luego el ¿CÓMO? y finalmente el ¿QUÉ?. La mayoría comunica al revés, empezando por los hechos y esperando que la gente se motive sola.

Un mensaje de liderazgo efectivo tiene tres componentes: claridad (¿qué estoy diciendo exactamente?), relevancia (¿por qué le importa a mi audiencia?) y acción (¿qué quiero que hagan con esto?).`,
        quote: { text: 'La comunicación es la habilidad número uno del liderazgo.', author: 'John C. Maxwell' },
        exercise: {
          prompt: 'Piensa en un mensaje importante que necesitas comunicar a tu equipo próximamente. Escríbelo usando el Círculo Dorado: primero el POR QUÉ (el propósito y el significado), luego el CÓMO (el proceso) y finalmente el QUÉ (el mensaje concreto).',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'En tu próxima reunión de equipo, comienza con el "por qué" antes del "qué". Explica el propósito y el impacto de lo que vas a comunicar antes de entrar a los detalles. Observa el nivel de engagement comparado con tus reuniones habituales.',
      },
      {
        id: 2,
        title: 'Escucha activa y comunicación no verbal',
        theory: `El 55% de la comunicación es no verbal (lenguaje corporal), el 38% es paraverbal (tono, ritmo, volumen) y solo el 7% es el contenido verbal. Esto significa que como líder, tu comunicación ocurre constantemente, incluso cuando no estás hablando.

La escucha activa es una de las habilidades más poderosas y menos practicadas del liderazgo. Implica escuchar con plena atención, sin preparar tu respuesta mientras el otro habla, haciendo preguntas que profundizan la conversación y resumiendo lo escuchado para confirmar comprensión.

Los líderes que practican escucha activa generan equipos más creativos, detectan problemas antes y construyen relaciones de mayor confianza. El mensaje implícito que envías cuando escuchas de verdad es: "Lo que dices importa. Tú importas."`,
        quote: { text: 'La mayoría de las personas no escucha para entender; escucha para responder.', author: 'Stephen R. Covey' },
        exercise: {
          prompt: 'Describe tres hábitos de comunicación tuya que sabes que no son efectivos (interrumpir, revisar el teléfono, dar soluciones rápidas antes de escuchar, etc.). ¿Cómo impactan cada uno en tu equipo? ¿Qué harás diferente?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'Practica la "escucha de 3 minutos": en tu próxima conversación importante, deja que la otra persona hable sin interrumpirla por al menos 3 minutos. Solo haz preguntas abiertas (¿Qué más? ¿Cómo te sientes al respecto? ¿Qué necesitas?). Registra lo que descubriste que no sabías.',
      },
      {
        id: 3,
        title: 'Comunicación difícil y conversaciones cruciales',
        theory: `Las conversaciones que más importan son frecuentemente las que más evitamos. Kerry Patterson et al. en "Conversaciones Cruciales" definen una conversación crucial como aquella donde las apuestas son altas, las emociones son intensas y las opiniones difieren. El problema: cuando más las necesitamos, somos peores comunicadores.

Las personas, frente a conversaciones cruciales, tienden al silencio (evitar el conflicto) o a la violencia verbal (dominar, atacar, etiquetar). El estado ideal es el diálogo: mantener un pool compartido de significado donde ambas partes sienten seguridad para contribuir honestamente.

Para lograrlo, los líderes deben: 1) Comenzar con el corazón (¿qué quiero realmente de esta conversación?), 2) Aprender a observar cuándo la conversación se vuelve insegura, 3) Crear seguridad reestableciendo el propósito compartido, 4) Hablar persuasivamente, no abrasivamente.`,
        quote: { text: 'El coraje comienza con mostrar y dejar ver quiénes somos realmente.', author: 'Brené Brown' },
        exercise: {
          prompt: 'Identifica una conversación crucial que hayas estado evitando con alguien de tu equipo, par o superior. Usa el marco: ¿Qué quiero para mí? ¿Qué quiero para ellos? ¿Qué quiero para la relación? ¿Cómo debería comportarme si realmente quisiera estos resultados?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'Ten esa conversación difícil que has estado evitando. Prepárala usando el marco de Conversaciones Cruciales. Después de tenerla, escribe lo que salió bien, lo que fue difícil y qué aprendiste del proceso.',
      },
    ],
    quiz: [
      { question: 'Según la investigación de Albert Mehrabian, ¿qué porcentaje de la comunicación es lenguaje corporal?', options: ['7%', '38%', '55%', '70%'], correct: 2 },
      { question: 'El "Círculo Dorado" de Simon Sinek propone comenzar la comunicación con:', options: ['El QUÉ (los hechos y resultados)', 'El CÓMO (el proceso)', 'El POR QUÉ (el propósito)', 'El QUIÉN (las personas)'], correct: 2 },
      { question: 'Una "conversación crucial" según Patterson et al. se define por:', options: ['Durar más de 30 minutos', 'Apuestas altas + emociones intensas + opiniones diferentes', 'Involucrar al menos 3 personas', 'Tener lugar en reuniones formales'], correct: 1 },
      { question: '¿Cuál es el estado ideal en una conversación crucial?', options: ['Silencio estratégico', 'Violencia verbal asertiva', 'Diálogo con pool compartido de significado', 'Negociación formal'], correct: 2 },
      { question: 'Un mensaje de liderazgo efectivo requiere:', options: ['Claridad + relevancia + acción', 'Brevedad + datos + autoridad', 'Emotividad + urgencia + jerarquía', 'Formalidad + detalle + seguimiento'], correct: 0 },
    ],
  },
  {
    id: 4,
    slug: 'ejecucion',
    title: 'Ejecución y Resultados',
    subtitle: 'Del plan a la acción',
    duration: '4 horas',
    objective: 'Desarrollar sistemas y habilidades para traducir estrategia en resultados concretos, a través de metas claras, priorización efectiva y seguimiento disciplinado.',
    competencies: ['Metas SMART', 'Priorización', 'Delegación', 'Gestión por KPIs'],
    badgeId: 'ejecutor',
    color: '#10b981',
    icon: '⚙️',
    lessons: [
      {
        id: 1,
        title: 'Metas SMART y priorización estratégica',
        theory: `La mayoría de los equipos no fracasan por falta de talento o esfuerzo, sino por falta de claridad. El marco de metas SMART (Específicas, Medibles, Alcanzables, Relevantes y con Tiempo definido) existe precisamente para eliminar la ambigüedad que paraliza la ejecución.

En "Las 4 Disciplinas de la Ejecución", McChesney, Covey y Huling identifican que la gran amenaza de la ejecución estratégica es el "Torbellino": las urgencias del día a día que consumen el 80-90% del tiempo y energía del equipo, dejando sin recursos a las metas verdaderamente importantes.

La solución es identificar las "Metas Crucialmente Importantes" (WIGs): las 1-2 metas que, si se logran, hacen que todo lo demás importe menos. Enfocarse en menos para lograr más.`,
        quote: { text: 'No se puede hacer todo. El líder que intenta hacerlo todo logra nada.', author: 'John C. Maxwell' },
        exercise: {
          prompt: 'Lista las 10 prioridades actuales de tu equipo. Ahora aplica el filtro brutal: si solo pudieras lograr 2 de ellas este trimestre, ¿cuáles generarían el mayor impacto en los objetivos de la organización? ¿Cómo cambiaría la asignación de recursos con esta perspectiva?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'Define una Meta Crucialmente Importante (WIG) para tu equipo para los próximos 30 días, en formato SMART. Comunícala en tu próxima reunión de equipo y pide a cada persona que identifique 2-3 acciones semanales que contribuyan directamente a esa meta.',
      },
      {
        id: 2,
        title: 'Delegación efectiva y desarrollo del equipo',
        theory: `La delegación es la habilidad que más separa a los líderes de alto impacto de los gerentes operativos. Delegar efectivamente no es solo "pasar trabajo": es una inversión en el desarrollo del equipo y en la capacidad organizacional.

El Modelo de Liderazgo Situacional de Blanchard propone que el estilo de delegación debe adaptarse al nivel de desarrollo del colaborador: Dirigir (D1: bajo desempeño, alto entusiasmo), Entrenar (D2: algo de competencia, menos motivación), Apoyar (D3: alta competencia, baja confianza), Delegar (D4: alta competencia + alto compromiso).

Los errores más comunes de delegación son: delegar solo tareas rutinarias y no proyectos de impacto, no definir el resultado esperado con claridad, y recuperar la tarea al primer obstáculo (lo que Blanchard llama "mono de regreso").`,
        quote: { text: 'Si quieres ir rápido, ve solo. Si quieres llegar lejos, ve acompañado.', author: 'Proverbio africano' },
        exercise: {
          prompt: 'Haz un inventario de tus responsabilidades actuales. Clasifica cada una en: A) Solo yo puedo hacerlo, B) Podría delegarlo con entrenamiento, C) Debería estar delegado ya. Para las de categoría C, ¿qué te ha impedido delegarlas?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'Elige una tarea de categoría B de tu inventario y delégala formalmente esta semana: define el resultado esperado, los recursos disponibles, los límites de autoridad y el mecanismo de seguimiento. Resiste el impulso de recuperar la tarea si hay dificultades.',
      },
      {
        id: 3,
        title: 'KPIs, seguimiento y accountability de equipo',
        theory: `Peter Drucker dijo: "Lo que no se mide, no se gestiona." Pero hay una tramón trampa: medir demasiado o medir lo incorrecto es igual de ineficaz que no medir. Los KPIs deben ser pocos, relevantes y vinculados directamente a los resultados que importan.

En las 4 Disciplinas de Ejecución, el "Marcador para los jugadores" (no para los coaches) es clave: el equipo necesita ver en tiempo real si está ganando o perdiendo. Este marcador genera engagement, urgencia y ownership que ningún reporte gerencial puede replicar.

El seguimiento efectivo no es micromanagement: es crear un ritmo cadenciado de accountability donde cada persona sabe exactamente a qué se comprometió la semana anterior, qué logró y qué hará la próxima semana para avanzar hacia la meta crucial.`,
        quote: { text: 'Lo que se mide mejora, y lo que se mide y se reporta mejora exponencialmente.', author: 'Peter Drucker' },
        exercise: {
          prompt: '¿Cuáles son los 3-5 KPIs que mejor reflejan el desempeño de tu equipo? ¿Con qué frecuencia los revisas? ¿El equipo los conoce y los entiende? ¿Están conectados a los objetivos estratégicos de la organización?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'Implementa una "Reunión de Accountability Semanal" de 20-30 minutos con tu equipo. Estructura: ¿Qué me comprometí la semana pasada? ¿Qué logré? ¿Qué me comprometí esta semana? Simple, consistente, sin excusas.',
      },
    ],
    quiz: [
      { question: 'Las siglas SMART en establecimiento de metas significan:', options: ['Simple, Medible, Ambicioso, Razonable, Temporal', 'Específica, Medible, Alcanzable, Relevante, con Tiempo', 'Sistemática, Motivante, Alineada, Registrable, Tangible', 'Sostenible, Medible, Ágil, Realista, Transformadora'], correct: 1 },
      { question: 'Las "4 Disciplinas de la Ejecución" identifican como mayor amenaza a la ejecución estratégica:', options: ['La falta de recursos presupuestales', 'El "Torbellino" de urgencias del día a día', 'La resistencia al cambio del equipo', 'La falta de talento en la organización'], correct: 1 },
      { question: 'En el Modelo de Liderazgo Situacional, ¿qué estilo aplica con colaboradores de alta competencia y alto compromiso?', options: ['Dirigir', 'Entrenar', 'Apoyar', 'Delegar'], correct: 3 },
      { question: 'El "mono de regreso" en delegación se refiere a:', options: ['Asignar tareas a la persona equivocada', 'Recuperar la tarea delegada al primer obstáculo', 'Delegar sin dar instrucciones claras', 'Microgestionar cada paso del proceso'], correct: 1 },
      { question: 'Un KPI efectivo debe ser:', options: ['Exhaustivo y cubrir todas las áreas posibles', 'Pocos, relevantes y vinculados a resultados que importan', 'Definido exclusivamente por la dirección general', 'Revisado solo en evaluaciones anuales'], correct: 1 },
    ],
  },
  {
    id: 5,
    slug: 'equipos',
    title: 'Construcción de Equipos',
    subtitle: 'Cultura de alto desempeño',
    duration: '4 horas',
    objective: 'Aprender a construir, cohesionar y desarrollar equipos de alto desempeño, creando condiciones de confianza, colaboración y seguridad psicológica.',
    competencies: ['Dinámicas de equipo', 'Seguridad psicológica', 'Gestión del talento', 'Resolución de conflictos'],
    badgeId: 'constructor_equipos',
    color: '#8b5cf6',
    icon: '🤝',
    lessons: [
      {
        id: 1,
        title: 'Las 5 Disfunciones de un Equipo',
        theory: `Patrick Lencioni identificó las cinco disfunciones que destruyen a los equipos de manera sistemática, apiladas en una pirámide:

1. **Ausencia de confianza:** Los miembros no se vulneran entre sí, ocultan errores y debilidades.
2. **Miedo al conflicto:** Discusiones artificialmente armoniosas en lugar de debates apasionados sobre ideas.
3. **Falta de compromiso:** Sin debate real, no hay buy-in genuino. Se asienten pero no se comprometen.
4. **Evitar accountability:** Sin compromiso, nadie se señala mutuamente cuando los estándares no se cumplen.
5. **Falta de atención a resultados:** El ego y el estatus individual se priorizan sobre los resultados del equipo.

El antídoto comienza en la base: construir confianza a través de la vulnerabilidad. El líder debe ir primero.`,
        quote: { text: 'Un equipo no es un grupo de personas que trabajan juntas. Es un grupo de personas que confían las unas en las otras.', author: 'Simon Sinek' },
        exercise: {
          prompt: 'Evalúa a tu equipo en las 5 disfunciones de Lencioni (escala 1-5 para cada una). ¿Cuál es la disfunción más crítica? ¿Cómo se manifiesta concretamente en el trabajo diario? ¿Qué acciones has tomado (o no) para abordarla?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'Organiza un ejercicio de vulnerabilidad con tu equipo: pide a cada persona (comenzando por ti) que comparta su mayor debilidad profesional y cómo impacta al equipo. Crea un ambiente donde esto sea visto como fortaleza, no como debilidad.',
      },
      {
        id: 2,
        title: 'Seguridad psicológica y alto desempeño',
        theory: `El Proyecto Aristóteles de Google (2012-2015) analizó 180 equipos buscando el factor común del alto desempeño. La conclusión fue sorprendente: no era el talento individual ni la experiencia técnica. El factor número uno era la seguridad psicológica.

Amy Edmondson define la seguridad psicológica como "la creencia compartida de que el equipo es seguro para tomar riesgos interpersonales". Significa que los miembros se sienten seguros para hablar, cuestionar, admitir errores y proponer ideas sin temor al ridículo o represalias.

Los líderes crean seguridad psicológica a través de comportamientos concretos: reaccionar con curiosidad (no con crítica) ante los errores, agradecer públicamente las malas noticias, modelar la incertidumbre propia y crear rituales de reflexión colectiva.`,
        quote: { text: 'La seguridad psicológica es la creencia de que uno no será castigado o humillado por hablar con ideas, preguntas, preocupaciones o errores.', author: 'Amy Edmondson' },
        exercise: {
          prompt: '¿Qué tan seguros se sienten los miembros de tu equipo para: a) admitir errores sin represalias, b) cuestionar tus decisiones, c) proponer ideas no convencionales, d) traer malas noticias? ¿Qué comportamientos tuyos o del equipo destruyen esa seguridad?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'En tu próxima reunión de equipo, comparte abiertamente un error tuyo reciente y qué aprendiste de él. Luego pregunta al equipo: "¿Qué estamos haciendo que hace difícil que vengan a mí con problemas o malas noticias?" Escucha sin defenderte.',
      },
      {
        id: 3,
        title: 'Reconocimiento, motivación intrínseca y desarrollo de talento',
        theory: `Daniel Pink en "La Sorprendente Verdad sobre qué nos Motiva" demuestra que para trabajo complejo y creativo, los incentivos externos (bonos, premios) son insuficientes. La motivación de alto rendimiento requiere tres elementos intrínsecos:

**Autonomía:** El deseo de dirigir nuestra propia vida y trabajo.
**Maestría:** El impulso de mejorar continuamente en algo que importa.
**Propósito:** El anhelo de hacer lo que hacemos al servicio de algo más grande que nosotros mismos.

El reconocimiento efectivo es específico (¿qué exactamente hiciste bien?), oportuno (cercano al momento del logro) y personal (¿qué significa para ti?). Gallup estima que los empleados que no se sienten reconocidos tienen el doble de probabilidad de buscar otro empleo en el próximo año.`,
        quote: { text: 'La apreciación es el mejor motivador del mundo. Nadie hace su mejor trabajo cuando se siente subvalorado.', author: 'Ken Blanchard' },
        exercise: {
          prompt: 'Para cada miembro de tu equipo, identifica: ¿Qué los motiva intrínsecamente? ¿Con qué frecuencia los reconoces de forma específica y personal? ¿Qué nivel de autonomía tienen en su trabajo diario? ¿Ven el propósito de su rol?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'Esta semana, da reconocimiento específico y personal a cada miembro de tu equipo. No el típico "buen trabajo": describe exactamente qué hicieron, por qué fue valioso para el equipo o la organización y cómo refleja sus fortalezas.',
      },
    ],
    quiz: [
      { question: 'Según Lencioni, ¿cuál es la base (primera disfunción) sobre la que se construyen todas las demás?', options: ['Falta de compromiso', 'Miedo al conflicto', 'Ausencia de confianza', 'Falta de atención a resultados'], correct: 2 },
      { question: '¿Qué encontró el Proyecto Aristóteles de Google como el factor número uno del alto desempeño en equipos?', options: ['Talento individual excepcional', 'Diversidad de habilidades', 'Seguridad psicológica', 'Experiencia técnica superior'], correct: 2 },
      { question: 'Según Daniel Pink, los tres elementos de la motivación intrínseca son:', options: ['Salario + beneficios + crecimiento', 'Autonomía + maestría + propósito', 'Reconocimiento + recursos + retos', 'Feedback + flexibilidad + formación'], correct: 1 },
      { question: 'Amy Edmondson define la seguridad psicológica como:', options: ['La ausencia total de conflictos en el equipo', 'La creencia de que el equipo es seguro para tomar riesgos interpersonales', 'Tener un ambiente de trabajo físicamente seguro', 'La confianza en que el jefe te apoya siempre'], correct: 1 },
      { question: 'Un reconocimiento efectivo debe ser:', options: ['General, frecuente y público siempre', 'Específico, oportuno y personal', 'Basado exclusivamente en resultados cuantitativos', 'Dado solo en evaluaciones formales'], correct: 1 },
    ],
  },
  {
    id: 6,
    slug: 'cultura',
    title: 'Cultura Organizacional',
    subtitle: 'El ADN que dejas',
    duration: '4 horas',
    objective: 'Comprender cómo los líderes crean, sostienen y transforman la cultura organizacional, y desarrollar la capacidad de ser un arquitecto cultural consciente.',
    competencies: ['Diseño cultural', 'Gestión del cambio', 'Valores organizacionales', 'Liderazgo adaptativo'],
    badgeId: 'arquitecto_cultural',
    color: '#E07B20',
    icon: '🏛️',
    lessons: [
      {
        id: 1,
        title: 'Cultura: el sistema operativo de la organización',
        theory: `Peter Drucker sentenció: "La cultura se come a la estrategia en el desayuno." Podemos tener la mejor estrategia del mundo, pero si la cultura no la soporta, fracasará. La cultura es el conjunto de comportamientos, creencias, rituales y narrativas que determinan "cómo se hacen las cosas aquí".

La cultura no es lo que está en los valores enmarcados en la pared. Es lo que ocurre cuando el jefe no está mirando. Es la respuesta que da un nuevo empleado cuando alguien le pregunta: "¿Cómo son las cosas realmente aquí?"

Edgar Schein propone que la cultura tiene tres niveles: artefactos (lo visible: espacios, rituales, símbolos), valores declarados (lo que decimos creer) y supuestos básicos (lo que realmente creemos, inconsciente y profundamente arraigado). El cambio cultural real ocurre en el nivel más profundo.`,
        quote: { text: 'La cultura se come a la estrategia en el desayuno.', author: 'Peter Drucker' },
        exercise: {
          prompt: 'Describe la cultura real de tu equipo u organización (no la aspiracional). ¿Qué comportamientos se premian implícitamente, aunque no sean los declarados? ¿Qué se tolera aunque esté en contra de los valores? ¿Qué comportamiento tuyo contribuye a esa cultura?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'Identifica un comportamiento cultural negativo que se tolera en tu equipo (tardanzas crónicas, chismes, falta de accountability). Esta semana, abórdalo directamente con la persona involucrada, explicando cómo impacta la cultura que quieren construir.',
      },
      {
        id: 2,
        title: 'Ser el arquitecto de la cultura que deseas',
        theory: `Los líderes no heredan culturas, las crean y las transforman. Cada interacción, decisión, reacción y conversación del líder es un ladrillo que construye —o destruye— la cultura del equipo.

Ron Heifetz en "Liderazgo Adaptativo" distingue entre problemas técnicos (tienen solución conocida, requieren expertise) y desafíos adaptativos (requieren cambio en creencias, valores y comportamientos). La mayoría de los retos culturales son adaptativos, no técnicos.

Las palancas del cambio cultural que un líder controla directamente son: a) qué comportamientos modela, b) qué celebra y qué castiga, c) a qué presta atención y qué ignora, d) cómo maneja las crisis (los momentos de verdad que revelan los valores reales), y e) qué historias cuenta sobre el equipo.`,
        quote: { text: 'Cada empresa tiene la cultura que su liderazgo merece.', author: 'Satya Nadella' },
        exercise: {
          prompt: 'Describe la cultura que quieres construir en tu equipo en 5 años. ¿Cómo se comportan las personas? ¿Cómo se toman las decisiones? ¿Cómo se manejan los errores? ¿Cómo se celebran los logros? ¿En qué difiere de la cultura actual?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'Identifica 3 "rituales culturales" que puedes implementar en tu equipo para reforzar la cultura deseada. Ejemplos: reunión semanal de aprendizajes, reconocimiento público semanal, revisión de valores en reuniones de inicio. Implementa uno esta semana.',
      },
      {
        id: 3,
        title: 'Liderando el cambio: de la resistencia al compromiso',
        theory: `John Kotter, en su modelo de 8 pasos para el cambio, identificó que el error número uno de los líderes de cambio es no crear suficiente sentido de urgencia. La gente no cambia cuando se le dice que debe cambiar; cambia cuando entiende profundamente por qué el status quo es insostenible.

La curva de adopción al cambio de Kübler-Ross muestra que las personas pasan por etapas predecibles: negación → frustración → depresión → experimentación → aceptación. El líder que entiende en qué etapa está cada miembro de su equipo puede adaptar su comunicación y soporte de manera efectiva.

La resistencia al cambio es información, no obstáculo. Cuando alguien se resiste, está comunicando miedos, pérdidas percibidas o desacuerdo con el proceso. El líder de impacto convierte la resistencia en conversación y la conversación en compromiso.`,
        quote: { text: 'El cambio no es un evento; es un proceso. El trabajo del líder es acompañar ese proceso.', author: 'William Bridges' },
        exercise: {
          prompt: 'Piensa en un cambio importante que estás liderando o que necesitas liderar en tu equipo. ¿Qué resistencias anticipas? ¿En qué etapa de la curva de cambio está cada persona? ¿Qué pierden con el cambio (aunque sea subjetivo)? ¿Cómo abordarás cada situación?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'Con el cambio que identificaste, crea un "mapa de stakeholders": lista a las personas afectadas, su nivel actual de apoyo (opositor / neutral / defensor) y una acción específica para moverse cada uno un nivel hacia el apoyo activo.',
      },
    ],
    quiz: [
      { question: '¿Qué significa la frase "la cultura se come a la estrategia en el desayuno"?', options: ['La estrategia siempre debe definir la cultura', 'Una cultura que no soporta la estrategia la hará fracasar', 'La cultura es menos importante que la estrategia', 'Los líderes deben ignorar la cultura y enfocarse en resultados'], correct: 1 },
      { question: 'Según Edgar Schein, ¿en qué nivel de la cultura ocurre el cambio real y profundo?', options: ['Artefactos visibles', 'Valores declarados', 'Supuestos básicos inconscientes', 'Rituales y celebraciones'], correct: 2 },
      { question: 'Heifetz distingue entre problemas técnicos y desafíos adaptativos. ¿Cuál es la diferencia clave?', options: ['Los técnicos son más costosos de resolver', 'Los adaptativos requieren cambios en creencias, valores y comportamientos', 'Los técnicos requieren más personas para resolverse', 'No hay diferencia real entre ambos'], correct: 1 },
      { question: 'Según Kotter, ¿cuál es el error número uno en procesos de cambio?', options: ['No tener suficiente presupuesto', 'No comunicar suficientemente', 'No crear suficiente sentido de urgencia', 'No involucrar a la dirección general'], correct: 2 },
      { question: 'La resistencia al cambio debe interpretarse como:', options: ['Un obstáculo a eliminar rápidamente', 'Información: miedos, pérdidas percibidas o desacuerdo con el proceso', 'Evidencia de empleados problemáticos', 'Un signo de que el cambio es incorrecto'], correct: 1 },
    ],
  },
  {
    id: 7,
    slug: 'operacion',
    title: 'Liderazgo en Operación',
    subtitle: 'Excelencia en el piso',
    duration: '4 horas',
    objective: 'Desarrollar las habilidades para liderar con efectividad en entornos operativos de alta demanda, creando estándares de excelencia y equipos de alto rendimiento en la operación diaria.',
    competencies: ['Gestión operativa', 'Estándares de calidad', 'Liderazgo de primera línea', 'Mejora continua'],
    badgeId: 'lider_operacional',
    color: '#0f172a',
    icon: '🔧',
    lessons: [
      {
        id: 1,
        title: 'El líder de primera línea: el eslabón crítico',
        theory: `Los líderes de primera línea —supervisores, jefes de área, coordinadores— son el eslabón más crítico de toda organización. Son la interfaz entre la estrategia corporativa y la ejecución real. Su capacidad para traducir directivas en acciones concretas determina el 80% de los resultados operativos.

McKinsey estima que una mejora del 10% en la efectividad del liderazgo de primera línea genera un incremento del 5-8% en la productividad de toda la organización. Sin embargo, este segmento es históricamente el más subdesarrollado y subapoyado.

El líder operativo efectivo domina tres capacidades: 1) gestión técnica (conoce los procesos y estándares de calidad), 2) gestión de personas (motiva, entrena y da seguimiento), y 3) gestión de problemas (diagnostica, prioriza y resuelve en tiempo real).`,
        quote: { text: 'El ritmo del líder es el ritmo del equipo.', author: 'John C. Maxwell' },
        exercise: {
          prompt: '¿Cómo distribuyes actualmente tu tiempo entre: a) trabajo técnico/operativo, b) gestión de personas, c) resolución de problemas, d) planeación y mejora? ¿Es la distribución correcta para tu rol? ¿Dónde deberías invertir más tiempo?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'Durante una semana, registra cómo inviertes cada hora de tu jornada laboral (en bloques de 30 minutos). Al final de la semana, analiza: ¿Qué porcentaje fue en actividades de alto impacto vs rutinas que podría hacer alguien más? ¿Qué cambiarías?',
      },
      {
        id: 2,
        title: 'Estándares operativos y mejora continua',
        theory: `La excelencia operativa no ocurre por accidente; es el resultado de estándares claros, disciplina consistente y una cultura de mejora continua. El concepto japonés de Kaizen —"mejora continua"— propone que pequeñas mejoras diarias, sostenidas en el tiempo, transforman radicalmente los procesos.

El ciclo PDCA (Planificar-Hacer-Verificar-Actuar) de Deming es la herramienta fundamental: planifica qué mejorar, implementa el cambio, mide los resultados y estandariza o ajusta según lo aprendido. Los equipos que dominan este ciclo son antibúgiles: se vuelven más fuertes con cada problema que enfrentan.

La estandarización no mata la creatividad; la potencia. Cuando los procesos básicos están estandarizados, el equipo tiene energía cognitiva libre para innovar en lo que realmente importa.`,
        quote: { text: 'La mejora continua es mejor que la perfección tardía.', author: 'Mark Twain' },
        exercise: {
          prompt: '¿Cuáles son los 3 procesos más críticos de tu área que NO están documentados o estandarizados? ¿Qué riesgos genera esto? ¿Qué pasaría si la persona que los domina se fuera mañana? ¿Cuál documentarías primero y por qué?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'Elige el proceso más crítico sin documentar de tu área. Esta semana, trabaja con la persona que lo domina para documentarlo en un procedimiento de máximo 1 página: objetivo, pasos clave, estándares de calidad y responsables.',
      },
      {
        id: 3,
        title: 'Toma de decisiones bajo presión y gestión de crisis',
        theory: `Los líderes operativos toman decenas de decisiones diarias bajo presión, tiempo limitado e información incompleta. La calidad de esas decisiones, multiplicada por semanas y meses, define el desempeño del área.

Gary Klein estudió cómo los expertos toman decisiones en situaciones de alta presión (bomberos, militares, médicos de urgencias) y encontró que no usan el análisis racional clásico: usan el reconocimiento de patrones. Esto confirma que la experiencia deliberada y el entrenamiento sistemático son inversiones críticas para el líder operativo.

El framework de decisiones bajo incertidumbre OODA (Observar-Orientar-Decidir-Actuar) del Col. Boyd sugiere que el líder que puede completar este ciclo más rápido que la situación evoluciona, mantiene la iniciativa y el control.`,
        quote: { text: 'Bajo presión, no subes a tu nivel de expectativas; caes a tu nivel de entrenamiento.', author: 'Archilochus' },
        exercise: {
          prompt: 'Describe una crisis operativa reciente en tu área. ¿Cómo tomaste las decisiones? ¿Qué información tenías y qué te faltó? ¿Cómo reaccionó tu equipo? ¿Qué protocolo o preparación previa habría mejorado la respuesta?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'Crea un "Protocolo de Crisis" para el escenario de mayor riesgo operativo de tu área: define los primeros 5 pasos a seguir, quién hace qué, cómo se comunica internamente y qué recursos se movilizan. Compártelo con tu equipo antes del próximo mes.',
      },
    ],
    quiz: [
      { question: 'Según McKinsey, una mejora del 10% en el liderazgo de primera línea genera:', options: ['Una mejora del 1-2% en productividad', 'Un 5-8% de incremento en productividad organizacional', 'Reducción del 20% en costos operativos', 'Un 15% de mejora en satisfacción del cliente'], correct: 1 },
      { question: '¿Qué significa Kaizen?', options: ['Sistema de gestión de calidad total', 'Mejora continua', 'Estándar de excelencia japonés', 'Ciclo de retroalimentación'], correct: 1 },
      { question: '¿Cuáles son las etapas del ciclo PDCA?', options: ['Planificar-Desarrollar-Controlar-Ajustar', 'Planificar-Hacer-Verificar-Actuar', 'Proceso-Diagnóstico-Corrección-Análisis', 'Priorizar-Delegar-Comunicar-Alcanzar'], correct: 1 },
      { question: 'El framework OODA fue desarrollado para:', options: ['Gestión de proyectos de largo plazo', 'Toma de decisiones rápidas en situaciones de alta incertidumbre', 'Evaluación de desempeño individual', 'Diseño de procesos operativos'], correct: 1 },
      { question: 'La estandarización de procesos:', options: ['Elimina la creatividad del equipo', 'Potencia la creatividad al liberar energía cognitiva para lo que importa', 'Es solo necesaria en industrias de manufactura', 'Corresponde exclusivamente al área de calidad'], correct: 1 },
    ],
  },
  {
    id: 8,
    slug: 'legado',
    title: 'Legado y Transformación',
    subtitle: 'Líderes que forman líderes',
    duration: '4 horas',
    objective: 'Desarrollar una visión de liderazgo que trasciende el desempeño individual, formando líderes, construyendo legado y contribuyendo a la transformación organizacional sostenible.',
    competencies: ['Mentoría', 'Pensamiento de legado', 'Liderazgo transformacional', 'Sucesión'],
    badgeId: 'legado_vivo',
    color: '#7c3aed',
    icon: '🌟',
    lessons: [
      {
        id: 1,
        title: 'Liderazgo transformacional: más allá de la transacción',
        theory: `James MacGregor Burns distinguió entre liderazgo transaccional (basado en intercambios: trabajo a cambio de salario, cumplimiento a cambio de reconocimiento) y liderazgo transformacional (que eleva a las personas más allá de sus intereses inmediatos hacia un propósito mayor).

Los líderes transformacionales actúan a través de cuatro dimensiones (las 4Is de Bass y Avolio): Influencia Idealizada (son un modelo de referencia), Motivación Inspiracional (articulan una visión convincente), Estimulación Intelectual (desafían el status quo y fomentan la creatividad) y Consideración Individual (atienden las necesidades únicas de cada persona).

El liderazgo transformacional no es un estilo de personalidad: es un conjunto de comportamientos que cualquier líder puede desarrollar conscientemente. La investigación muestra que los equipos con líderes transformacionales tienen mayor engagement, menor rotación y mejores resultados a largo plazo.`,
        quote: { text: 'La medida de un líder no es cuánto logró, sino cuántos líderes formó.', author: 'John C. Maxwell' },
        exercise: {
          prompt: '¿En qué porcentaje de tu liderazgo actual eres transaccional (intercambio de tareas y resultados) vs transformacional (elevo a las personas a un propósito mayor)? ¿Qué comportamientos específicos necesitas cambiar para ser más transformacional?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'Identifica a un miembro de tu equipo con alto potencial al que no le has dado suficiente atención de desarrollo. Esta semana, programa una conversación de carrera de 45 minutos: ¿Qué aspiraciones tiene? ¿Qué le falta para llegar ahí? ¿Cómo puedes ayudarlo?',
      },
      {
        id: 2,
        title: 'Mentoría, coaching y desarrollo de líderes',
        theory: `Existe una diferencia crítica entre mentoring y coaching. El mentor comparte su experiencia y conocimiento para guiar al mentoreado. El coach hace preguntas poderosas para que el coachee descubra sus propias respuestas. Ambos son invaluables; los grandes líderes practican los dos.

El modelo GROW de John Whitmore (Goal-Reality-Options-Will) es el marco de coaching más utilizado en el mundo corporativo: ¿Cuál es tu meta? ¿Cuál es la realidad actual? ¿Qué opciones tienes? ¿Qué harás y cuándo?

El mayor retorno sobre la inversión de tiempo de un líder senior es el desarrollo de líderes junior. Un líder que desarrolla 10 líderes multiplica su impacto por 10. Ese es el comienzo del legado.`,
        quote: { text: 'Uno es demasiado pequeño para pretender hacer grandes cosas. El impacto real requiere trabajo en equipo y multiplicación.', author: 'John C. Maxwell' },
        exercise: {
          prompt: 'Haz un inventario de mentoría: ¿A quién estás mentoreando actualmente de manera intencional? ¿Con qué frecuencia? ¿Tienes claro el objetivo de esa relación? ¿Quién te mentoreó a ti y qué impacto tuvo? ¿Estás pagando ese legado hacia adelante?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'Elige a un líder junior con potencial y comprométete a mentorearlo formalmente durante 3 meses. Definen juntos: la frecuencia de reuniones, los temas a desarrollar y cómo medirán el progreso. La primera sesión esta semana.',
      },
      {
        id: 3,
        title: 'Construyendo tu legado',
        theory: `Stephen Covey invita en "Los 7 Hábitos" a comenzar con el fin en mente: imagina tu propio funeral y escucha qué dicen sobre ti las personas que más importan. ¿Qué quieres que digan? Esa claridad define el tipo de líder que necesitas ser hoy.

El legado no se construye en el último capítulo de tu carrera; se construye en cada interacción, cada decisión y cada conversación. Los líderes que dejan un legado duradero son aquellos que constantemente preguntaron: "¿Cómo estoy haciendo a otros mejores? ¿Qué dejaré cuando me vaya?"

La sucesión es el acto final del buen líder. Preparar a quien tomará tu lugar no es una amenaza a tu posición; es la expresión más alta de liderazgo. Un líder insustituible es, en realidad, un líder que falló en desarrollar a otros.`,
        quote: { text: 'Cuando ya no estés aquí, la única pregunta que importa es: ¿qué cambió porque tú viviste?', author: 'Winston Churchill' },
        exercise: {
          prompt: 'Escribe tu "eulogía de liderazgo": en un párrafo, describe qué quieres que digan de ti como líder las personas de tu equipo dentro de 10 años. ¿Qué lograste? ¿Cómo impactaste sus vidas? ¿Qué valores modelaste? ¿Qué cambió porque tú lideraste?',
          placeholder: 'Escribe aquí tu reflexión...',
        },
        challenge: 'Define tu Plan de Sucesión: identifica a la persona con mayor potencial para asumir tu rol en el futuro. Diseña un plan de desarrollo de 6 meses para esa persona: ¿qué experiencias necesita? ¿qué habilidades debe desarrollar? ¿cómo la expondrás a nuevos desafíos?',
      },
    ],
    quiz: [
      { question: 'Burns distingue entre liderazgo transaccional y transformacional. ¿Cuál es la diferencia fundamental?', options: ['El transaccional paga mejor', 'El transformacional eleva a las personas hacia un propósito mayor más allá de sus intereses inmediatos', 'El transformacional requiere más autoridad formal', 'No hay diferencia práctica entre ambos estilos'], correct: 1 },
      { question: 'Las 4Is del liderazgo transformacional (Bass y Avolio) son:', options: ['Integridad, Inteligencia, Innovación, Influencia', 'Influencia Idealizada, Motivación Inspiracional, Estimulación Intelectual, Consideración Individual', 'Iniciativa, Impacto, Involucramiento, Inspiración', 'Identidad, Intención, Implementación, Impacto'], correct: 1 },
      { question: '¿Cuáles son las fases del modelo de coaching GROW?', options: ['Gestión-Recursos-Objetivos-Wijden', 'Goals-Reality-Options-Will (Meta-Realidad-Opciones-Voluntad)', 'Guía-Reflexión-Observación-Trabajo', 'Generar-Revisar-Ordenar-Wiretap'], correct: 1 },
      { question: 'Un líder insustituible es:', options: ['El máximo exponente del liderazgo', 'Un líder que falló en desarrollar a otros', 'Alguien con habilidades técnicas únicas', 'El tipo de líder que toda organización necesita'], correct: 1 },
      { question: 'El segundo hábito de Covey "Comenzar con el fin en mente" aplicado al liderazgo significa:', options: ['Definir metas anuales muy claras', 'Planear la estrategia antes de ejecutar', 'Tener claridad de qué legado quieres dejar y actuar en consecuencia hoy', 'Establecer fecha de retiro desde temprano en la carrera'], correct: 2 },
    ],
  },
];

export default modules;
