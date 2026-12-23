import { useLanguage } from '../../../hooks/useLanguage.js'
import styles from './CaseStudy.module.css'

export function ValidationTable({ validation }) {
  const { lang, pick } = useLanguage()
  const number = new Intl.NumberFormat(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  const percent = new Intl.NumberFormat(lang, {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const { columns } = validation

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <caption>{pick(validation.caption)}</caption>
        <thead>
          <tr>
            <th scope="col">{pick(columns.phase)}</th>
            <th scope="col">{pick(columns.study)}</th>
            <th scope="col">{pick(columns.simulation)}</th>
            <th scope="col">{pick(columns.error)}</th>
          </tr>
        </thead>
        <tbody>
          {validation.rows.map((row) => (
            <tr key={row.label.es}>
              <th scope="row">{pick(row.label)}</th>
              <td>{number.format(row.study)}</td>
              <td>{number.format(row.simulation)}</td>
              <td>{percent.format(row.error / 100)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
