import { site } from '../../../data/site.js'
import { useLanguage } from '../../../hooks/useLanguage.js'
import { Button } from '../../ui/Button/Button.jsx'
import { Container } from '../../ui/Container/Container.jsx'
import { Icon } from '../../ui/Icon/Icon.jsx'
import styles from './Hero.module.css'

export function Hero() {
  const { t, pick } = useLanguage()

  return (
    <section id="inicio" className={styles.hero} aria-labelledby="inicio-title">
      <Container className={styles.layout}>
        <figure className={styles.portrait}>
          <div className={styles.frame}>
            <img
              className={styles.photo}
              src={site.photo}
              alt={site.name}
              width="460"
              height="460"
              fetchPriority="high"
            />
            <figcaption className={styles.location}>
              <Icon name="pin" size={14} />
              {pick(site.location)}
            </figcaption>
          </div>
        </figure>

        <div>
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
            <Button href="#contacto" variant="secondary">
              {t.hero.ctaContact}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
