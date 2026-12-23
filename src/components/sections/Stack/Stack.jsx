import { useLanguage } from '../../../hooks/useLanguage.js'
import { Section } from '../../ui/Section/Section.jsx'
import { TechMarquee } from './TechMarquee.jsx'
import styles from './Stack.module.css'

export function Stack() {
  const { t } = useLanguage()
  return (
    <Section id="stack" title={t.stack.title} intro={t.stack.intro} bleed={<TechMarquee />}>
      <p className={styles.hint}>
        <span className={styles.hintPause}>{t.stack.hintPause} </span>
        {t.stack.hintDocs}
      </p>
    </Section>
  )
}
