import { tools } from '../../../data/stack.js'
import { useLanguage } from '../../../hooks/useLanguage.js'
import { TechIcon } from '../../ui/TechIcon/TechIcon.jsx'
import styles from './TechMarquee.module.css'

// Cinta sin fin: la lista va dos veces y la pista se desplaza justo la mitad.
// La copia existe solo para la vista (fuera del árbol de accesibilidad y del tabulador).
export function TechMarquee() {
  const { t, pick } = useLanguage()

  const renderList = (copy) => (
    <ul className={styles.list} aria-hidden={copy || undefined} data-copy={copy || undefined}>
      {tools.map((tool) => (
        <li key={tool.name}>
          <a
            className={styles.card}
            data-learning={tool.learning || undefined}
            href={pick(tool.docs)}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={copy ? -1 : undefined}
          >
            <span className={styles.tile}>
              <TechIcon icon={tool.icon} size={22} className={styles.logo} />
            </span>
            <span>
              <span className={styles.name}>{tool.name}</span>
              <span className={styles.category}>{pick(tool.category)}</span>
            </span>
            <span className="visually-hidden">{t.externalHint}</span>
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <div className={styles.viewport}>
      <div className={styles.track}>
        {renderList(false)}
        {renderList(true)}
      </div>
    </div>
  )
}
