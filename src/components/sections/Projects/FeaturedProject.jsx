import { useState } from 'react'
import { useLanguage } from '../../../hooks/useLanguage.js'
import { Button } from '../../ui/Button/Button.jsx'
import { CaseStudy } from './CaseStudy.jsx'
import { DietChanges } from './DietChanges.jsx'
import { LdlChart } from './LdlChart.jsx'
import styles from './Projects.module.css'

export function FeaturedProject({ project }) {
  const { t, pick } = useLanguage()
  const [open, setOpen] = useState(false)
  const titleId = `${project.id}-title`

  return (
    <article className={styles.card} aria-labelledby={titleId}>
      <div className={styles.visual}>
        <LdlChart chart={project.chart} animate />
      </div>

      <div className={styles.info}>
        <div className={styles.meta}>
          <p className={styles.badge}>{t.projects.featured}</p>
          <p>{pick(project.date)}</p>
        </div>

        <div>
          <h3 id={titleId} className={styles.title}>
            {pick(project.title)}
          </h3>
          <p className={styles.subtitle}>{pick(project.subtitle)}</p>
        </div>

        <p className={styles.summary}>{pick(project.summary)}</p>
        <DietChanges series={project.chart.series} />

        <ul className={styles.stack}>
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className={styles.links}>
          <Button onClick={() => setOpen(true)} aria-haspopup="dialog">
            {t.projects.caseStudy}
          </Button>
          <Button href={project.links.repo} variant="secondary" icon="github" external>
            {t.projects.repo}
          </Button>
        </div>
      </div>

      {open && <CaseStudy project={project} onClose={() => setOpen(false)} />}
    </article>
  )
}
