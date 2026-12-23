import { Container } from '../Container/Container.jsx'
import styles from './Section.module.css'

// Envoltorio común de las secciones: id ancla, título h2 y entradilla opcional.
// `bleed` se pinta a todo el ancho, fuera del contenedor.
// El espaciado vertical entre secciones vive solo aquí.
export function Section({ id, title, intro, action, bleed, children }) {
  const headingId = `${id}-title`
  return (
    <section id={id} className={styles.section} aria-labelledby={headingId}>
      <Container>
        <header className={styles.header}>
          <h2 id={headingId} className={styles.title}>
            {title}
          </h2>
          {intro && <p className={styles.intro}>{intro}</p>}
          {action && <div className={styles.action}>{action}</div>}
        </header>
        {children}
      </Container>
      {bleed}
    </section>
  )
}
