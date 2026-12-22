// Mapa curado de logos (simple-icons, monocromos). Los imports nombrados
// permiten que Vite incluya solo estos iconos en el bundle.
import {
  siApacheairflow,
  siApachekafka,
  siApachespark,
  siCss,
  siDocker,
  siGit,
  siGithub,
  siGnubash,
  siHtml5,
  siJavascript,
  siKubernetes,
  siLinux,
  siMongodb,
  siMysql,
  siPostgresql,
  siPython,
  siReact,
} from 'simple-icons'

export const brandIcons = {
  python: siPython.path,
  bash: siGnubash.path,
  spark: siApachespark.path,
  kafka: siApachekafka.path,
  airflow: siApacheairflow.path,
  postgresql: siPostgresql.path,
  mysql: siMysql.path,
  mongodb: siMongodb.path,
  docker: siDocker.path,
  kubernetes: siKubernetes.path,
  linux: siLinux.path,
  git: siGit.path,
  github: siGithub.path,
  react: siReact.path,
  javascript: siJavascript.path,
  html: siHtml5.path,
  css: siCss.path,
}

// Glifos neutros para lo que no tiene logo en simple-icons.
export const fallbackIcons = {
  // Cilindro de base de datos.
  sql: {
    stroke: true,
    path: 'M4 6c0-1.66 3.58-3 8-3s8 1.34 8 3-3.58 3-8 3-8-1.34-8-3ZM4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3',
  },
  // Barras de un cuadro de mando.
  powerbi: {
    stroke: false,
    path: 'M3 13h4.5v8H3zM9.75 8h4.5v13h-4.5zM16.5 3H21v18h-4.5z',
  },
}
