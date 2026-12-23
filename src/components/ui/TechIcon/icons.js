// Mapa curado de logos (simple-icons: trazado y color de marca). Los imports nombrados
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
  siTelefonica,
} from 'simple-icons'

export const brandIcons = {
  python: siPython,
  bash: siGnubash,
  spark: siApachespark,
  kafka: { path: siApachekafka.path },
  airflow: siApacheairflow,
  postgresql: siPostgresql,
  mysql: siMysql,
  mongodb: siMongodb,
  docker: siDocker,
  kubernetes: siKubernetes,
  linux: siLinux,
  git: siGit,
  github: { path: siGithub.path },
  react: siReact,
  javascript: siJavascript,
  html: siHtml5,
  css: siCss,
  telefonica: siTelefonica,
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
    hex: 'F2C811',
    path: 'M3 13h4.5v8H3zM9.75 8h4.5v13h-4.5zM16.5 3H21v18h-4.5z',
  },
}
