import { projects, upcoming } from '../../../data/projects.js'
import { useLanguage } from '../../../hooks/useLanguage.js'
import { Section } from '../../ui/Section/Section.jsx'
import { FeaturedProject } from './FeaturedProject.jsx'
import styles from './Projects.module.css'

export function Projects() {
  const { t, pick } = useLanguage()
  const featured = projects.find((project) => project.featured)

  return (
    <Section id="proyectos" title={t.projects.title} intro={t.projects.intro}>
      {featured && <FeaturedProject project={featured} />}
      {upcoming.enabled && (
        <p className={styles.upcoming}>
          <span className={styles.upcomingDot} aria-hidden="true" />
          {pick(upcoming.text)}
        </p>
      )}
    </Section>
  )
}
