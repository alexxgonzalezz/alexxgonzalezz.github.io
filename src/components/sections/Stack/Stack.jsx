import { useLanguage } from '../../../hooks/useLanguage.js'
import { Section } from '../../ui/Section/Section.jsx'
import { TechMarquee } from './TechMarquee.jsx'

export function Stack() {
  const { t } = useLanguage()
  return <Section id="stack" title={t.stack.title} intro={t.stack.intro} bleed={<TechMarquee />} />
}
