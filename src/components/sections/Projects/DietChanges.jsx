import { useLanguage } from '../../../hooks/useLanguage.js'
import styles from './Projects.module.css'

// Cambio porcentual del LDL entre la semana 0 y la 12. Hace de leyenda de la gráfica.
export function DietChanges({ series }) {
  const { t, lang, pick } = useLanguage()
  const percent = new Intl.NumberFormat(lang, {
    style: 'percent',
    maximumFractionDigits: 0,
    signDisplay: 'always',
  })

  return (
    <div>
      <p className={styles.label}>{t.projects.change}</p>
      <ul className={styles.changes}>
        {series.map((diet, index) => (
          <li key={diet.id}>
            <span className={styles.key} data-series={index + 1} aria-hidden="true" />
            <strong>{percent.format(diet.values.at(-1) / diet.values[0] - 1)}</strong>
            <span className={styles.dietName}>{pick(diet.label)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
