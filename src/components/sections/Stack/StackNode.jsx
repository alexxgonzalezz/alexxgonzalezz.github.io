import { useLanguage } from '../../../hooks/useLanguage.js'
import { TechIcon } from '../../ui/TechIcon/TechIcon.jsx'
import styles from './StackDiagram.module.css'

export function StackNode({ layer, selected, onSelect, onKeyDown, buttonRef }) {
  const { t, pick } = useLanguage()

  return (
    <button
      ref={buttonRef}
      type="button"
      className={`${styles.node} ${styles[layer.kind] ?? ''}`}
      data-layer={layer.id}
      aria-pressed={selected}
      aria-controls="stack-panel"
      onClick={() => onSelect(layer.id)}
      onKeyDown={onKeyDown}
    >
      <span className={styles.nodeHead}>
        <span className={styles.nodeTitle}>{pick(layer.label)}</span>
        {layer.kind === 'learning' && (
          <span className={styles.state}>
            <span className={styles.stateDot} aria-hidden="true" />
            {t.stack.learning}
          </span>
        )}
      </span>
      <span className={styles.tools}>
        {layer.tools.map((tool) => (
          <span key={tool.name} className={styles.tool}>
            <TechIcon icon={tool.icon} size={15} />
            {tool.short ?? tool.name}
          </span>
        ))}
      </span>
    </button>
  )
}
