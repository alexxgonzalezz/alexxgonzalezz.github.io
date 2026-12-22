import { about } from '../../../data/about.js'
import { useLanguage } from '../../../hooks/useLanguage.js'
import { Section } from '../../ui/Section/Section.jsx'
import styles from './About.module.css'

export function About() {
  const { t, pick } = useLanguage()

  return (
    <Section id="sobre-mi" title={t.about.title}>
      <div className={styles.grid}>
        <div className={styles.text}>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph.es}>{pick(paragraph)}</p>
          ))}
        </div>

        <div>
          <h3 className={styles.processTitle}>{t.about.processTitle}</h3>
          <ol className={styles.process}>
            {about.process.map((step, index) => (
              <li key={step.title.es} className={styles.step}>
                <span className={styles.number} aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <p className={styles.stepTitle}>{pick(step.title)}</p>
                  <p className={styles.stepDetail}>{pick(step.detail)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
