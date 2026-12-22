import { useLanguage } from '../../../hooks/useLanguage.js'
import { Button } from '../../ui/Button/Button.jsx'
import styles from './Projects.module.css'

function ValidationTable({ validation }) {
  const { lang, pick } = useLanguage()
  const number = new Intl.NumberFormat(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  const percent = new Intl.NumberFormat(lang, {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const { columns } = validation

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <caption className={styles.caption}>{pick(validation.caption)}</caption>
        <thead>
          <tr>
            <th scope="col">{pick(columns.phase)}</th>
            <th scope="col" className={styles.num}>{pick(columns.study)}</th>
            <th scope="col" className={styles.num}>{pick(columns.simulation)}</th>
            <th scope="col" className={styles.num}>{pick(columns.error)}</th>
          </tr>
        </thead>
        <tbody>
          {validation.rows.map((row) => (
            <tr key={row.label.es}>
              <th scope="row">{pick(row.label)}</th>
              <td className={styles.num}>{number.format(row.study)}</td>
              <td className={styles.num}>{number.format(row.simulation)}</td>
              <td className={styles.num}>{percent.format(row.error / 100)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function FeaturedProject({ project }) {
  const { t, pick } = useLanguage()
  const titleId = `${project.id}-title`

  return (
    <article className={styles.featured} aria-labelledby={titleId}>
      <div className={styles.meta}>
        <p>
          {pick(project.context)}
          {project.year && `, ${project.year}`}
        </p>
        {project.grade && (
          <p className={styles.grade}>
            {t.projects.grade} <strong>{project.grade}</strong>
          </p>
        )}
      </div>

      <h3 id={titleId} className={styles.featuredTitle}>
        {pick(project.title)}
      </h3>
      <p className={styles.summary}>{pick(project.summary)}</p>

      {(project.challenge || project.approach) && (
        <div className={styles.columns}>
          {project.challenge && (
            <div>
              <h4 className={styles.subhead}>{t.projects.challenge}</h4>
              <p className={styles.body}>{pick(project.challenge)}</p>
            </div>
          )}
          {project.approach && (
            <div>
              <h4 className={styles.subhead}>{t.projects.approach}</h4>
              <p className={styles.body}>{pick(project.approach)}</p>
            </div>
          )}
        </div>
      )}

      {project.pipeline && (
        <div className={styles.block}>
          <h4 className={styles.subhead}>{t.projects.pipeline}</h4>
          <ol className={styles.pipeline}>
            {project.pipeline.map((step, index) => (
              <li key={step.title.es} className={styles.step}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {index + 1}
                </span>
                <p className={styles.stepTitle}>{pick(step.title)}</p>
                <p className={styles.stepDetail}>{pick(step.detail)}</p>
              </li>
            ))}
          </ol>
        </div>
      )}

      <div className={styles.closing}>
        {project.validation && (
          <div>
            <h4 className={styles.subhead}>{t.projects.validation}</h4>
            <ValidationTable validation={project.validation} />
          </div>
        )}

        <div className={styles.aside}>
          {project.outcome && <p className={styles.body}>{pick(project.outcome)}</p>}

          <div>
            <h4 className={styles.subhead}>{t.projects.stack}</h4>
            <ul className={styles.stack}>
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>

          <div className={styles.links}>
            {project.links.repo && (
              <Button href={project.links.repo} variant="secondary" external>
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
      </div>
    </article>
  )
}
