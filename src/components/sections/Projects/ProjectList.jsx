import { useLanguage } from '../../../hooks/useLanguage.js'
import { Button } from '../../ui/Button/Button.jsx'
import styles from './Projects.module.css'

// Proyectos secundarios: una fila por proyecto, escala de 1 a N.
export function ProjectList({ projects }) {
  const { t, pick } = useLanguage()

  return (
    <ul className={styles.list}>
      {projects.map((project) => (
        <li key={project.id} className={styles.row}>
          <div>
            <h3 className={styles.rowTitle}>{pick(project.title)}</h3>
            {project.context && (
              <p className={styles.rowContext}>
                {pick(project.context)}
                {project.year && `, ${project.year}`}
              </p>
            )}
          </div>
          <div className={styles.rowBody}>
            <p className={styles.body}>{pick(project.summary)}</p>
            <ul className={styles.stack}>
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <div className={styles.links}>
              {project.links.repo && (
                <Button href={project.links.repo} variant="text" external>
                  {t.projects.repo}
                </Button>
              )}
              {project.links.demo && (
                <Button href={project.links.demo} variant="text" external>
                  {t.projects.demo}
                </Button>
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}
