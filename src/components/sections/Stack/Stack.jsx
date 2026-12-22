import { useLanguage } from '../../../hooks/useLanguage.js'
import { Section } from '../../ui/Section/Section.jsx'
import { StackDiagram } from './StackDiagram.jsx'

export function Stack() {
  const { t } = useLanguage()
  return (
    <Section id="stack" title={t.stack.title} intro={t.stack.intro}>
      <StackDiagram />
    </Section>
  )
}
