import { useEffect, useRef } from 'react'
import { useLanguage } from '../../../hooks/useLanguage.js'
import { Button } from '../../ui/Button/Button.jsx'
import { Icon } from '../../ui/Icon/Icon.jsx'
import { DietChanges } from './DietChanges.jsx'
import { LdlChart } from './LdlChart.jsx'
import { ValidationTable } from './ValidationTable.jsx'
import styles from './CaseStudy.module.css'

// Diálogo modal nativo: atrapa el foco, se cierra con Escape o al pulsar fuera.
export function CaseStudy({ project, onClose }) {
  const { t, pick } = useLanguage()
  const ref = useRef(null)
  const titleId = `${project.id}-case-title`

  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
  }, [])

  const close = () => ref.current.close()

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && close()}
    >
      <div className={styles.content}>
        <header className={styles.header}>
          <div>
            <p className={styles.meta}>
              {pick(project.date)}
              {project.grade && `, ${t.projects.grade.toLowerCase()} ${project.grade}`}
            </p>
            <h3 id={titleId} className={styles.title}>
              {pick(project.title)}
            </h3>
            <p className={styles.subtitle}>{pick(project.subtitle)}</p>
          </div>
          <button type="button" className={styles.close} onClick={close} aria-label={t.projects.close}>
            <Icon name="close" />
          </button>
        </header>

        <div className={styles.panel}>
          <LdlChart chart={project.chart} />
          <DietChanges series={project.chart.series} />
        </div>

        <section>
          <h4 className={styles.subhead}>{t.projects.challenge}</h4>
          <p>{pick(project.challenge)}</p>
        </section>

        <section>
          <h4 className={styles.subhead}>{t.projects.approach}</h4>
          <p>{pick(project.approach)}</p>
          <ol className={styles.steps}>
            {project.pipeline.map((step) => (
              <li key={step.title.es}>
                <strong>{pick(step.title)}.</strong> {pick(step.detail)}
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h4 className={styles.subhead}>{t.projects.conclusions}</h4>
          <ul className={styles.conclusions}>
            {project.conclusions.map((item) => (
              <li key={item.es}>{pick(item)}</li>
            ))}
          </ul>
          <ValidationTable validation={project.validation} />
        </section>

        <footer className={styles.footer}>
          <ul className={styles.stack} aria-label={t.projects.stack}>
            {project.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          <Button href={project.links.repo} variant="secondary" icon="github" external>
            {t.projects.repo}
          </Button>
        </footer>
      </div>
    </dialog>
  )
}
