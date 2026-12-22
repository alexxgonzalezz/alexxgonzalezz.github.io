import { projects, upcoming } from '../../../data/projects.js'
import { useLanguage } from '../../../hooks/useLanguage.js'
import { Section } from '../../ui/Section/Section.jsx'
import { FeaturedProject } from './FeaturedProject.jsx'
import { ProjectList } from './ProjectList.jsx'
import styles from './Projects.module.css'

export function Projects() {
  const { t, pick } = useLanguage()
  const featured = projects.find((project) => project.featured)
  const rest = projects.filter((project) => project !== featured)

  return (
    <Section id="proyectos" title={t.projects.title}>
      {featured && <FeaturedProject project={featured} />}
      {rest.length > 0 && <ProjectList projects={rest} />}
      {upcoming.enabled && (
        <p className={styles.upcoming}>
          <span className={styles.upcomingDot} aria-hidden="true" />
          <span>
            <strong className={styles.upcomingLabel}>{t.projects.upcoming}:</strong>{' '}
            {pick(upcoming.text)}
          </span>
        </p>
      )}
    </Section>
  )
}
