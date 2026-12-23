import { site } from '../../../data/site.js'
import { useCopyToClipboard } from '../../../hooks/useCopyToClipboard.js'
import { useLanguage } from '../../../hooks/useLanguage.js'
import { Button } from '../../ui/Button/Button.jsx'
import { Section } from '../../ui/Section/Section.jsx'
import styles from './Contact.module.css'

export function Contact() {
  const { t, pick } = useLanguage()
  const { status, copy } = useCopyToClipboard()
  const copied = status === 'copied'

  return (
    <Section id="contacto" title={t.contact.title} intro={t.contact.lead}>
      <div className={styles.emailRow}>
        <a href={`mailto:${site.email}`} className={styles.email}>
          {site.email}
        </a>
        <Button
          variant="secondary"
          icon={copied ? 'check' : 'copy'}
          className={copied ? styles.copied : ''}
          onClick={() => copy(site.email)}
        >
          {copied ? t.contact.copied : t.contact.copy}
        </Button>
      </div>

      <p className={styles.feedback} role="status">
        {status === 'error' && t.contact.copyError}
        {copied && <span className="visually-hidden">{t.contact.copied}</span>}
      </p>

      <div className={styles.links}>
        <Button href={pick(site.cv)} icon="download" download>
          {t.contact.cv}
        </Button>
        <Button href={site.links.github} variant="text" icon="github" external>
          GitHub
        </Button>
        <Button href={site.links.linkedin} variant="text" icon="linkedin" external>
          LinkedIn
        </Button>
      </div>
    </Section>
  )
}
