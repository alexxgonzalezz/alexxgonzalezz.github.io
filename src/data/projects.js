// Proyectos. El que tiene `featured: true` se muestra en la tarjeta horizontal
// y su caso de estudio se abre en un diálogo.
//
// Pendiente para cuando haya más proyectos: tarjetas verticales debajo del
// destacado y filtro por categoría (ver CLAUDE.md).
//
// Los textos traducibles van como { es, en }.

export const projects = [
  {
    id: 'tfg-cardiovascular-abm',
    featured: true,
    date: { es: 'Julio de 2026', en: 'July 2026' },
    grade: '10/10',
    title: { es: 'Trabajo de Fin de Grado', en: 'Bachelor’s thesis' },
    subtitle: {
      es: 'Diseño y Desarrollo de un Modelo Basado en Agentes para Evaluar la Eficacia de las Intervenciones Dietéticas en la Salud Cardiovascular',
      en: 'Design and development of an agent-based model to evaluate the effectiveness of dietary interventions on cardiovascular health',
    },
    summary: {
      es: 'Un simulador que predice cómo cambia el colesterol de una población durante 12 semanas según la dieta que sigue.',
      en: 'A simulator that predicts how a population’s cholesterol changes over 12 weeks depending on its diet.',
    },
    // Media de colesterol LDL (mmol/L) por semana, de la 0 a la 12. Valores leídos
    // de results/evolucion_ldl.png del repositorio. El orden fija el color de cada serie.
    chart: {
      title: { es: 'Colesterol LDL (mmol/L) en 12 semanas', en: 'LDL cholesterol (mmol/L) over 12 weeks' },
      series: [
        {
          id: 'mediterranean',
          label: { es: 'Mediterránea', en: 'Mediterranean' },
          values: [4.4, 4.35, 4.25, 4.15, 4.06, 3.99, 3.95, 3.93, 3.92, 3.92, 3.91, 3.91, 3.91],
        },
        {
          id: 'low-fat',
          label: { es: 'Baja en grasas', en: 'Low-fat' },
          values: [4.11, 4.07, 4.02, 3.96, 3.91, 3.88, 3.85, 3.84, 3.83, 3.83, 3.83, 3.83, 3.83],
        },
        {
          id: 'keto',
          label: { es: 'Cetogénica', en: 'Ketogenic' },
          values: [4.19, 4.24, 4.32, 4.4, 4.48, 4.53, 4.57, 4.58, 4.59, 4.6, 4.6, 4.6, 4.6],
        },
        {
          id: 'vegetarian',
          label: { es: 'Vegetariana', en: 'Vegetarian' },
          values: [4.18, 4.07, 3.88, 3.66, 3.48, 3.34, 3.25, 3.21, 3.19, 3.18, 3.17, 3.17, 3.17],
        },
      ],
    },
    challenge: {
      es: 'Medir el efecto real de una dieta exige ensayos clínicos caros, lentos y difíciles de repetir. El reto era construir una alternativa computacional lo bastante fiel como para experimentar sin poner en riesgo a pacientes reales.',
      en: 'Measuring the real effect of a diet takes clinical trials that are expensive, slow and hard to repeat. The challenge was to build a computational alternative faithful enough to experiment without putting real patients at risk.',
    },
    approach: {
      es: 'En lugar de tratar a la población como una media, cada paciente es un agente con su propio perfil clínico. Un motor biológico basado en ecuaciones médicas actualiza su colesterol semana a semana, y el modelo incorpora comportamiento humano: variaciones en la comida y abandono de la dieta.',
      en: 'Instead of treating the population as an average, each patient is an agent with their own clinical profile. A biological engine built on medical equations updates their cholesterol week by week, and the model adds human behaviour: day-to-day variation in food and dropping out of the diet.',
    },
    pipeline: [
      {
        title: { es: 'Parametrización', en: 'Parameters' },
        detail: {
          es: 'Población, ingesta y tasas de abandono tomadas del ensayo clínico de referencia.',
          en: 'Population, intake and dropout rates taken from the reference clinical trial.',
        },
      },
      {
        title: { es: 'Pacientes virtuales', en: 'Virtual patients' },
        detail: {
          es: '412 agentes heterogéneos, cada uno con su perfil, colesterol inicial y hábitos.',
          en: '412 heterogeneous agents, each with their own profile, baseline cholesterol and habits.',
        },
      },
      {
        title: { es: 'Simulación semanal', en: 'Weekly simulation' },
        detail: {
          es: '12 pasos en los que grasas, fibra, fitoesteroles y pérdida de peso actualizan el colesterol.',
          en: '12 steps in which fats, fibre, phytosterols and weight loss update cholesterol.',
        },
      },
      {
        title: { es: 'Montecarlo', en: 'Monte Carlo' },
        detail: {
          es: '1.000 ejecuciones independientes para eliminar el efecto del azar.',
          en: '1,000 independent runs to remove the effect of chance.',
        },
      },
      {
        title: { es: 'Análisis y validación', en: 'Analysis and validation' },
        detail: {
          es: 'Resultados unificados con Pandas, visualizados con Seaborn y contrastados con el ensayo real.',
          en: 'Results merged with Pandas, plotted with Seaborn and checked against the real trial.',
        },
      },
    ],
    conclusions: [
      {
        es: 'La dieta vegetariana fue la más eficaz: redujo el LDL en torno a 1,0 mmol/L.',
        en: 'The vegetarian diet was the most effective: it lowered LDL by about 1.0 mmol/L.',
      },
      {
        es: 'La mediterránea y la baja en grasas lograron reducciones intermedias y sostenidas.',
        en: 'The Mediterranean and low-fat diets achieved moderate, sustained reductions.',
      },
      {
        es: 'La cetogénica fue la más perjudicial: el LDL subió en torno a 0,4 mmol/L.',
        en: 'The ketogenic diet was the most harmful: LDL rose by about 0.4 mmol/L.',
      },
      {
        es: 'El modelo reproduce el ensayo real Medi-RIVAGE con un error relativo inferior al 2 %.',
        en: 'The model reproduces the real Medi-RIVAGE trial with a relative error below 2%.',
      },
    ],
    // Datos de results/mape.tex del repositorio.
    validation: {
      caption: {
        es: 'Colesterol total (mmol/L): ensayo Medi-RIVAGE frente a la simulación',
        en: 'Total cholesterol (mmol/L): Medi-RIVAGE trial vs. simulation',
      },
      columns: {
        phase: { es: 'Dieta y momento', en: 'Diet and time point' },
        study: { es: 'Ensayo', en: 'Trial' },
        simulation: { es: 'Simulación', en: 'Simulation' },
        error: { es: 'Error relativo', en: 'Relative error' },
      },
      rows: [
        { label: { es: 'Mediterránea, inicio', en: 'Mediterranean, start' }, study: 6.6, simulation: 6.6, error: 0.02 },
        { label: { es: 'Mediterránea, 3 meses', en: 'Mediterranean, 3 months' }, study: 6.2, simulation: 6.26, error: 1.05 },
        { label: { es: 'Baja en grasas, inicio', en: 'Low-fat, start' }, study: 6.4, simulation: 6.4, error: 0.02 },
        { label: { es: 'Baja en grasas, 3 meses', en: 'Low-fat, 3 months' }, study: 6.1, simulation: 6.09, error: 0.18 },
      ],
    },
    stack: ['Python', 'Mesa', 'Pandas', 'NumPy', 'Seaborn'],
    links: {
      repo: 'https://github.com/alexxgonzalezz/TFG_CardiovascularABM',
    },
  },
]

// Aviso bajo los proyectos, con el punto verde. Pon `enabled: false` para ocultarlo.
export const upcoming = {
  enabled: true,
  text: { es: 'Trabajando en nuevos proyectos…', en: 'Working on new projects…' },
}
