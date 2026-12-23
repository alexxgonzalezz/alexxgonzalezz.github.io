import { useState } from 'react'
import { experiences } from '../../../data/experience.js'
import { useLanguage } from '../../../hooks/useLanguage.js'
import { Button } from '../../ui/Button/Button.jsx'
import { Section } from '../../ui/Section/Section.jsx'
import { ExperienceCard } from './ExperienceCard.jsx'
import styles from './Experience.module.css'

export function Experience() {
  const { t } = useLanguage()
  const [openIds, setOpenIds] = useState([])
  const allOpen = openIds.length === experiences.length

  const toggle = (id) =>
    setOpenIds((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]))

  return (
    <Section
      id="experiencia"
      title={t.experience.title}
      intro={t.experience.intro}
      action={
        <Button
          variant="secondary"
          icon={allOpen ? 'collapse' : 'expand'}
          onClick={() => setOpenIds(allOpen ? [] : experiences.map((job) => job.id))}
        >
          {allOpen ? t.experience.collapseAll : t.experience.expandAll}
        </Button>
      }
    >
      <ul className={styles.list}>
        {experiences.map((job) => (
          <li key={job.id}>
            <ExperienceCard job={job} open={openIds.includes(job.id)} onToggle={() => toggle(job.id)} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
