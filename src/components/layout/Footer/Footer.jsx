import { site } from '../../../data/site.js'
import { useLanguage } from '../../../hooks/useLanguage.js'
import { Container } from '../../ui/Container/Container.jsx'
import { Icon } from '../../ui/Icon/Icon.jsx'
import styles from './Footer.module.css'

// Año calculado una vez al cargar el módulo.
const YEAR = new Date().getFullYear()

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <p>
          © {YEAR} {site.name}
        </p>
        <a href="#inicio" className={styles.top}>
          {t.footer.backToTop}
          <Icon name="arrowUp" size={16} />
        </a>
      </Container>
    </footer>
  )
}
