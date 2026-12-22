import { useLanguage } from '../../../hooks/useLanguage.js'
import { TechIcon } from '../../ui/TechIcon/TechIcon.jsx'
import styles from './StackDiagram.module.css'

export function StackDetail({ layer }) {
  const { t, pick } = useLanguage()

  return (
    <div id="stack-panel" className={styles.panel} aria-labelledby="stack-panel-title">
      <div key={layer.id} className={styles.panelInner}>
        <header className={styles.panelHead}>
          <h3 id="stack-panel-title" className={styles.panelTitle}>
            {pick(layer.label)}
          </h3>
          {layer.kind === 'learning' && (
            <span className={styles.state}>
              <span className={styles.stateDot} aria-hidden="true" />
              {t.stack.learning}
            </span>
          )}
        </header>
        <p className={styles.panelSummary}>{pick(layer.summary)}</p>
        <ul className={styles.detailList}>
          {layer.tools.map((tool) => (
            <li key={tool.name} className={styles.detailItem}>
              <TechIcon icon={tool.icon} size={20} className={styles.detailIcon} />
              <div>
                <p className={styles.detailName}>{tool.name}</p>
                <p className={styles.detailUsage}>{pick(tool.usage)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
