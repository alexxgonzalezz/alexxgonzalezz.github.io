import { useEffect, useRef, useState } from 'react'
import { useInView } from '../../../hooks/useInView.js'
import { useLanguage } from '../../../hooks/useLanguage.js'
import styles from './LdlChart.module.css'

const HEIGHT = 320
const PAD = { top: 12, right: 40, bottom: 40, left: 30 }
const MIN = 3
const MAX = 4.7
const TICKS = [3, 3.5, 4, 4.5]
const LAST_WEEK = 12

// Separa las etiquetas finales que quedarían montadas unas sobre otras.
function spread(positions, gap) {
  const order = positions.map((y, index) => ({ y, index })).sort((a, b) => a.y - b.y)
  order.forEach((item, i) => {
    if (i > 0) item.y = Math.max(item.y, order[i - 1].y + gap)
  })
  return order.sort((a, b) => a.index - b.index).map((item) => item.y)
}

// Líneas dibujadas en píxeles reales (según el ancho disponible) para que el texto no encoja.
// Con `animate`, las líneas avanzan de la semana 0 a la 12 la primera vez que se ven.
export function LdlChart({ chart, animate = false }) {
  const { t, lang, pick } = useLanguage()
  const ref = useRef(null)
  const [width, setWidth] = useState(0)
  const [week, setWeek] = useState(null)
  const [skipped, setSkipped] = useState(false)
  const inView = useInView(ref, 0.5)

  let draw = 'done'
  if (animate && !skipped) draw = inView ? 'drawing' : 'waiting'

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const decimals = new Intl.NumberFormat(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  const tick = new Intl.NumberFormat(lang, { minimumFractionDigits: 1 })

  const plotRight = width - PAD.right
  const x = (w) => PAD.left + (w / LAST_WEEK) * (plotRight - PAD.left)
  const y = (v) => PAD.top + ((MAX - v) / (MAX - MIN)) * (HEIGHT - PAD.top - PAD.bottom)
  const ends = spread(
    chart.series.map((diet) => y(diet.values.at(-1))),
    14,
  )

  const onPointerMove = (event) => {
    const offset = event.clientX - event.currentTarget.getBoundingClientRect().left
    const ratio = (offset - PAD.left) / (plotRight - PAD.left)
    // Al explorar la gráfica se muestra completa, aunque siguiera dibujándose.
    setSkipped(true)
    setWeek(Math.round(Math.min(1, Math.max(0, ratio)) * LAST_WEEK))
  }

  return (
    <figure className={styles.figure}>
      <figcaption className={styles.caption}>{pick(chart.title)}</figcaption>
      <div ref={ref} className={styles.plot}>
        {width > 0 && (
          <svg
            width={width}
            height={HEIGHT}
            role="img"
            data-draw={draw}
            aria-label={pick(chart.title)}
            onPointerMove={onPointerMove}
            onPointerLeave={() => setWeek(null)}
          >
            {TICKS.map((value) => (
              <g key={value}>
                <line className={styles.grid} x1={PAD.left} x2={plotRight} y1={y(value)} y2={y(value)} />
                <text className={styles.axis} x={PAD.left - 6} y={y(value) + 4} textAnchor="end">
                  {tick.format(value)}
                </text>
              </g>
            ))}
            {[0, 4, 8, 12].map((w) => (
              <text key={w} className={styles.axis} x={x(w)} y={HEIGHT - 22} textAnchor="middle">
                {w}
              </text>
            ))}
            <text className={styles.axis} x={(PAD.left + plotRight) / 2} y={HEIGHT - 5} textAnchor="middle">
              {t.projects.weeks}
            </text>

            {week !== null && (
              <line className={styles.cursor} x1={x(week)} x2={x(week)} y1={PAD.top} y2={HEIGHT - PAD.bottom} />
            )}

            <g className={styles.lines}>
              {chart.series.map((diet, index) => (
                <polyline
                  key={diet.id}
                  data-series={index + 1}
                  points={diet.values.map((v, w) => `${x(w)},${y(v)}`).join(' ')}
                />
              ))}
            </g>
            {chart.series.map((diet, index) => (
              <g key={diet.id} data-series={index + 1} className={styles.end}>
                <circle cx={x(week ?? LAST_WEEK)} cy={y(diet.values[week ?? LAST_WEEK])} r="4" />
                <text className={styles.axis} x={plotRight + 8} y={ends[index] + 4}>
                  {decimals.format(diet.values.at(-1))}
                </text>
              </g>
            ))}
          </svg>
        )}

        {week !== null && (
          <div className={styles.tooltip} data-side={week > LAST_WEEK / 2 ? 'left' : 'right'}>
            <p>
              {t.projects.week} {week}
            </p>
            <ul>
              {chart.series.map((diet, index) => (
                <li key={diet.id} data-series={index + 1}>
                  <span className={styles.key} aria-hidden="true" />
                  {pick(diet.label)}
                  <strong>{decimals.format(diet.values[week])}</strong>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </figure>
  )
}
