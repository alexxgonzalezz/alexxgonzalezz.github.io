// Proyectos. El primero con `featured: true` se muestra como caso de estudio;
// el resto aparece como lista, así que añadir uno nuevo es añadir un objeto.
//
// Campos (los marcados con ? son opcionales y solo se muestran si existen):
//   id, featured?, title, context, year?, grade?, summary,
//   challenge?, approach?, outcome?,
//   pipeline?:   [{ title, detail }]            → pasos numerados
//   validation?: { caption, columns, rows }     → tabla de resultados
//   stack:       ['Python', …]
//   links:       { repo?, demo? }
// Los textos traducibles van como { es, en }.

export const projects = [
  {
    id: 'tfg-cardiovascular-abm',
    featured: true,
    // TODO: año de defensa del TFG (se muestra junto al contexto si lo rellenas).
    year: null,
    grade: '10/10',
    title: {
      es: 'Modelo basado en agentes para evaluar dietas en la salud cardiovascular',
      en: 'Agent-based model to evaluate diets for cardiovascular health',
    },
    context: {
      es: 'Trabajo de Fin de Grado, Ingeniería y Sistemas de Datos (ETSIT-UPM)',
      en: 'Bachelor’s thesis, Data Systems Engineering (ETSIT-UPM)',
    },
    summary: {
      es: 'Un simulador que predice cómo evolucionan el colesterol total y el LDL de una población durante 12 semanas con cuatro dietas: mediterránea, baja en grasas, vegetariana y cetogénica.',
      en: 'A simulator that predicts how total and LDL cholesterol evolve in a population over 12 weeks on four diets: Mediterranean, low-fat, vegetarian and ketogenic.',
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
    outcome: {
      es: 'El modelo reproduce el ensayo real con un error relativo inferior al 2 %. La dieta vegetariana resultó la más eficaz para reducir el colesterol, y la cetogénica, la más perjudicial.',
      en: 'The model reproduces the real trial with a relative error below 2%. The vegetarian diet proved the most effective at lowering cholesterol, and the ketogenic diet the most harmful.',
    },
    stack: ['Python', 'Mesa', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter'],
    links: {
      repo: 'https://github.com/alexxgonzalezz/TFG_CardiovascularABM',
    },
  },
]

// Fila discreta al final de la sección. Pon `enabled: false` para ocultarla.
export const upcoming = {
  enabled: true,
  text: {
    es: 'Pipelines con Spark, Kafka y Airflow.',
    en: 'Pipelines with Spark, Kafka and Airflow.',
  },
}
