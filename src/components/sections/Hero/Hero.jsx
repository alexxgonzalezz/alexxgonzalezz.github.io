import { site } from '../../../data/site.js'
import { useLanguage } from '../../../hooks/useLanguage.js'
import { Button } from '../../ui/Button/Button.jsx'
import { Container } from '../../ui/Container/Container.jsx'
import styles from './Hero.module.css'

export function Hero() {
  const { t, pick } = useLanguage()

  return (
    <section id="inicio" className={styles.hero} aria-labelledby="inicio-title">
      <Container>
        <p className={styles.status}>
          <span className={styles.dot} aria-hidden="true" />
          {pick(site.status)}
        </p>

        <h1 id="inicio-title" className={styles.name}>
          <span className={styles.line}>{site.firstName}</span>{' '}
          <span className={styles.line}>{site.lastName}</span>
        </h1>
        <p className={styles.role}>{pick(site.role)}</p>

        <p className={styles.lead}>{t.hero.lead}</p>

        <div className={styles.actions}>
          <Button href="#proyectos">{t.hero.ctaProjects}</Button>
          <Button href={site.cv} variant="secondary" icon="download" download>
            {t.hero.ctaCv}
          </Button>
          <Button href="#contacto" variant="text">
            {t.hero.ctaContact}
          </Button>
        </div>
      </Container>
    </section>
  )
}
