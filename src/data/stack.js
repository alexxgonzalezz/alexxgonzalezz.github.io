// Tecnologías de la cinta, en orden de aparición.
//
// `icon` apunta a src/components/ui/TechIcon/icons.js.
// `docs` es la documentación oficial: una URL, o { es, en } si existe traducida.
// `learning: true` la marca como «aprendiendo» (borde discontinuo y punto ámbar).

const category = {
  language: { es: 'Lenguaje', en: 'Language' },
  scripting: { es: 'Scripting', en: 'Scripting' },
  streaming: { es: 'Streaming', en: 'Streaming' },
  processing: { es: 'Procesamiento', en: 'Processing' },
  orchestration: { es: 'Orquestación', en: 'Orchestration' },
  database: { es: 'Base de datos', en: 'Database' },
  containers: { es: 'Contenedores', en: 'Containers' },
  system: { es: 'Sistema operativo', en: 'Operating system' },
  versioning: { es: 'Control de versiones', en: 'Version control' },
  collaboration: { es: 'Repositorios', en: 'Repositories' },
  frontend: { es: 'Frontend', en: 'Frontend' },
  bi: { es: 'Business Intelligence', en: 'Business Intelligence' },
}

export const tools = [
  {
    name: 'Python',
    icon: 'python',
    category: category.language,
    docs: { es: 'https://docs.python.org/es/3/', en: 'https://docs.python.org/3/' },
  },
  {
    // SQL es un estándar sin documentación oficial abierta: se enlaza la de PostgreSQL.
    name: 'SQL',
    icon: 'sql',
    category: category.language,
    docs: 'https://www.postgresql.org/docs/current/sql.html',
  },
  {
    name: 'Bash',
    icon: 'bash',
    category: category.scripting,
    docs: 'https://www.gnu.org/software/bash/manual/',
  },
  {
    name: 'Apache Kafka',
    icon: 'kafka',
    category: category.streaming,
    docs: 'https://kafka.apache.org/documentation/',
  },
  {
    name: 'Apache Spark',
    icon: 'spark',
    category: category.processing,
    docs: 'https://spark.apache.org/docs/latest/',
  },
  {
    name: 'Apache Airflow',
    icon: 'airflow',
    category: category.orchestration,
    docs: 'https://airflow.apache.org/docs/',
  },
  {
    name: 'PostgreSQL',
    icon: 'postgresql',
    category: category.database,
    docs: 'https://www.postgresql.org/docs/',
  },
  {
    name: 'MySQL',
    icon: 'mysql',
    category: category.database,
    docs: 'https://dev.mysql.com/doc/',
  },
  {
    name: 'MongoDB',
    icon: 'mongodb',
    category: category.database,
    docs: 'https://www.mongodb.com/docs/',
  },
  {
    name: 'Docker',
    icon: 'docker',
    category: category.containers,
    docs: 'https://docs.docker.com/',
  },
  {
    name: 'Kubernetes',
    icon: 'kubernetes',
    category: category.orchestration,
    docs: { es: 'https://kubernetes.io/es/docs/home/', en: 'https://kubernetes.io/docs/home/' },
  },
  {
    name: 'Linux',
    icon: 'linux',
    category: category.system,
    docs: 'https://docs.kernel.org/',
  },
  {
    name: 'Git',
    icon: 'git',
    category: category.versioning,
    docs: 'https://git-scm.com/doc',
  },
  {
    name: 'GitHub',
    icon: 'github',
    category: category.collaboration,
    docs: { es: 'https://docs.github.com/es', en: 'https://docs.github.com/en' },
  },
  {
    name: 'React',
    icon: 'react',
    category: category.frontend,
    docs: { es: 'https://es.react.dev/learn', en: 'https://react.dev/learn' },
  },
  {
    name: 'JavaScript',
    icon: 'javascript',
    category: category.frontend,
    docs: {
      es: 'https://developer.mozilla.org/es/docs/Web/JavaScript',
      en: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    },
  },
  {
    name: 'HTML',
    icon: 'html',
    category: category.frontend,
    docs: {
      es: 'https://developer.mozilla.org/es/docs/Web/HTML',
      en: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
    },
  },
  {
    name: 'CSS',
    icon: 'css',
    category: category.frontend,
    docs: {
      es: 'https://developer.mozilla.org/es/docs/Web/CSS',
      en: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
    },
  },
  {
    name: 'Power BI',
    icon: 'powerbi',
    category: category.bi,
    learning: true,
    docs: {
      es: 'https://learn.microsoft.com/es-es/power-bi/',
      en: 'https://learn.microsoft.com/en-us/power-bi/',
    },
  },
]
