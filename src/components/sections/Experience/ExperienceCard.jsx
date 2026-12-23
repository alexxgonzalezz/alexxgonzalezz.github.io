import { useLanguage } from '../../../hooks/useLanguage.js'
import { Icon } from '../../ui/Icon/Icon.jsx'
import { TechIcon } from '../../ui/TechIcon/TechIcon.jsx'
import styles from './Experience.module.css'

const initials = (name) =>
  name
    .split(' ')
    .map((word) => word[0])
    .join('')

export function ExperienceCard({ job, open, onToggle }) {
  const { t, pick } = useLanguage()
  const panelId = `${job.id}-detail`

  return (
    <article className={styles.card} data-open={open || undefined}>
      <h3 className={styles.heading}>
        <button
          type="button"
          className={styles.summaryButton}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className={styles.logo} aria-hidden="true">
            {job.logo ? <TechIcon icon={job.logo} size={26} /> : initials(job.company)}
          </span>
          <span className={styles.info}>
            <span className={styles.role}>{pick(job.role)}</span>
            <span className={styles.meta}>
              <span className={styles.company}>{job.company}</span>
              <span className={styles.period}>
                <Icon name="calendar" size={15} />
                {pick(job.period)}
              </span>
            </span>
          </span>
          <span className={styles.toggle}>
            <span className={styles.toggleLabel}>
              {open ? t.experience.hide : t.experience.show}
            </span>
            <span className={styles.chevron}>
              <Icon name="chevronDown" size={18} />
            </span>
          </span>
        </button>
      </h3>

      <div id={panelId} className={styles.panel}>
        <div className={styles.panelClip}>
          <div className={styles.detail}>
            <p className={styles.summary}>{pick(job.summary)}</p>
            <ul className={styles.highlights}>
              {job.highlights.map((item) => (
                <li key={item.label.es}>
                  <strong>{pick(item.label)}:</strong> {pick(item.text)}
                </li>
              ))}
            </ul>
            <div className={styles.tech}>
              <span className={styles.techLabel}>{t.experience.tech}:</span>
              <ul className={styles.chips}>
                {job.tech.map((name) => (
                  <li key={name} className={styles.chip}>
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
