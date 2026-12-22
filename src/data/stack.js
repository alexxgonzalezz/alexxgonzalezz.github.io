// Stack tecnológico, organizado como un diagrama de arquitectura.
//
// kind:
//   'flow'     → nodo del flujo principal (con conectores)
//   'learning' → en aprendizaje (borde discontinuo y estado «Aprendiendo»)
//   'platform' → banda horizontal sobre la que se apoya todo el flujo
//
// `icon` apunta a src/components/ui/TechIcon/icons.js.
// `usage` es la línea «para qué la uso» que aparece en el panel de detalle.
// La colocación de cada capa en el diagrama vive en StackDiagram.module.css
// ([data-layer="…"]): si añades una capa, dale también su posición allí.

export const layers = [
  {
    id: 'languages',
    kind: 'flow',
    label: { es: 'Lenguajes y scripting', en: 'Languages and scripting' },
    summary: {
      es: 'La base con la que escribo todo lo demás.',
      en: 'The foundation I write everything else with.',
    },
    tools: [
      {
        name: 'Python',
        icon: 'python',
        usage: {
          es: 'Mi lenguaje principal: pipelines, transformación de datos, scripts y modelado.',
          en: 'My main language: pipelines, data transformation, scripting and modelling.',
        },
      },
      {
        name: 'SQL',
        icon: 'sql',
        usage: {
          es: 'Consultar, modelar y validar datos en bases relacionales.',
          en: 'Querying, modelling and validating data in relational databases.',
        },
      },
      {
        name: 'Bash',
        icon: 'bash',
        usage: {
          es: 'Automatizar tareas del sistema y encadenar procesos en Linux.',
          en: 'Automating system tasks and chaining processes on Linux.',
        },
      },
    ],
  },
  {
    id: 'dataeng',
    kind: 'flow',
    label: { es: 'Ingeniería de datos', en: 'Data engineering' },
    summary: {
      es: 'Mover, transformar y orquestar datos.',
      en: 'Moving, transforming and orchestrating data.',
    },
    tools: [
      {
        name: 'Apache Kafka',
        short: 'Kafka',
        icon: 'kafka',
        usage: {
          es: 'Ingesta y transporte de eventos en tiempo real entre sistemas.',
          en: 'Ingesting and moving real-time events between systems.',
        },
      },
      {
        name: 'Apache Spark',
        short: 'Spark',
        icon: 'spark',
        usage: {
          es: 'Procesamiento distribuido de grandes volúmenes, en lote y en streaming.',
          en: 'Distributed processing of large volumes, in batch and streaming.',
        },
      },
      {
        name: 'Apache Airflow',
        short: 'Airflow',
        icon: 'airflow',
        usage: {
          es: 'Orquestar y programar pipelines como DAG, con dependencias y reintentos.',
          en: 'Orchestrating and scheduling pipelines as DAGs, with dependencies and retries.',
        },
      },
    ],
  },
  {
    id: 'databases',
    kind: 'flow',
    label: { es: 'Bases de datos', en: 'Databases' },
    summary: {
      es: 'Donde los datos se guardan y se consultan.',
      en: 'Where data is stored and queried.',
    },
    tools: [
      {
        name: 'PostgreSQL',
        icon: 'postgresql',
        usage: {
          es: 'Mi base relacional de referencia para datos estructurados y analítica.',
          en: 'My go-to relational database for structured data and analytics.',
        },
      },
      {
        name: 'MySQL',
        icon: 'mysql',
        usage: {
          es: 'Bases relacionales para aplicaciones y cargas transaccionales.',
          en: 'Relational databases for applications and transactional workloads.',
        },
      },
      {
        name: 'MongoDB',
        icon: 'mongodb',
        usage: {
          es: 'Documentos JSON y datos semiestructurados con esquema flexible.',
          en: 'JSON documents and semi-structured data with a flexible schema.',
        },
      },
    ],
  },
  {
    id: 'web',
    kind: 'flow',
    label: { es: 'Desarrollo web', en: 'Web development' },
    summary: {
      es: 'Donde los datos se muestran.',
      en: 'Where data gets shown.',
    },
    tools: [
      {
        name: 'React',
        icon: 'react',
        usage: {
          es: 'Interfaces para visualizar y explorar datos, como esta web.',
          en: 'Interfaces to visualise and explore data, like this site.',
        },
      },
      {
        name: 'JavaScript',
        short: 'JS',
        icon: 'javascript',
        usage: {
          es: 'La lógica del lado del cliente en mis proyectos web.',
          en: 'Client-side logic in my web projects.',
        },
      },
      {
        name: 'HTML',
        icon: 'html',
        usage: {
          es: 'Estructura semántica y accesible.',
          en: 'Semantic, accessible structure.',
        },
      },
      {
        name: 'CSS',
        icon: 'css',
        usage: {
          es: 'Maquetación y diseño responsive, sin frameworks.',
          en: 'Responsive layout and design, no frameworks.',
        },
      },
    ],
  },
  {
    id: 'bi',
    kind: 'learning',
    label: { es: 'Business Intelligence', en: 'Business intelligence' },
    summary: {
      es: 'Convertir datos en decisiones de negocio. Es lo que estoy aprendiendo ahora.',
      en: 'Turning data into business decisions. It is what I am learning right now.',
    },
    tools: [
      {
        name: 'Power BI',
        icon: 'powerbi',
        usage: {
          es: 'Modelado de datos y cuadros de mando para negocio.',
          en: 'Data modelling and business dashboards.',
        },
      },
    ],
  },
  {
    id: 'containers',
    kind: 'platform',
    label: { es: 'Contenedores y orquestación', en: 'Containers and orchestration' },
    summary: {
      es: 'Cómo se empaqueta y se despliega todo lo anterior.',
      en: 'How everything above gets packaged and deployed.',
    },
    tools: [
      {
        name: 'Docker',
        icon: 'docker',
        usage: {
          es: 'Empaquetar cada servicio con sus dependencias para que funcione igual en cualquier máquina.',
          en: 'Packaging each service with its dependencies so it runs the same on any machine.',
        },
      },
      {
        name: 'Kubernetes',
        icon: 'kubernetes',
        usage: {
          es: 'Desplegar y escalar contenedores en un clúster.',
          en: 'Deploying and scaling containers on a cluster.',
        },
      },
    ],
  },
  {
    id: 'systems',
    kind: 'platform',
    label: { es: 'Sistemas y control de versiones', en: 'Systems and version control' },
    summary: {
      es: 'El entorno de trabajo y el historial de cada cambio.',
      en: 'The working environment and the history of every change.',
    },
    tools: [
      {
        name: 'Linux',
        icon: 'linux',
        usage: {
          es: 'Donde desarrollo y donde se ejecutan los servicios.',
          en: 'Where I develop and where services run.',
        },
      },
      {
        name: 'Git',
        icon: 'git',
        usage: {
          es: 'Control de versiones de código, configuración y pipelines.',
          en: 'Version control for code, configuration and pipelines.',
        },
      },
      {
        name: 'GitHub',
        icon: 'github',
        usage: {
          es: 'Repositorios, revisión de cambios y publicación de proyectos.',
          en: 'Repositories, code review and publishing projects.',
        },
      },
    ],
  },
]

// Conexiones del flujo principal (de dónde a dónde van los datos).
export const edges = [
  { from: 'languages', to: 'dataeng' },
  { from: 'dataeng', to: 'databases' },
  { from: 'databases', to: 'web' },
  { from: 'databases', to: 'bi', dashed: true },
]

export const defaultLayer = 'dataeng'
