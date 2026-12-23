import { useEffect, useState } from 'react'
import styles from './Hero.module.css'

const START_DELAY = 400
const CHAR_DELAY = 85

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Escribe el nombre letra a letra. Las letras pendientes ya ocupan su sitio
// (invisibles), así el resto del Hero no se mueve mientras se escribe.
export function TypedName({ lines }) {
  const total = lines.join('').length
  const [count, setCount] = useState(reducedMotion ? total : 0)

  useEffect(() => {
    if (count >= total) return undefined
    const timer = setTimeout(() => setCount(count + 1), count ? CHAR_DELAY : START_DELAY)
    return () => clearTimeout(timer)
  }, [count, total])

  return (
    <>
      <span className="visually-hidden">{lines.join(' ')}</span>
      <span aria-hidden="true">
        {lines.map((line, i) => {
          const start = lines.slice(0, i).join('').length
          const typed = Math.min(Math.max(count - start, 0), line.length)
          const isLast = i === lines.length - 1
          const hasCaret =
            !reducedMotion && count >= start && (count < start + line.length || isLast)

          return (
            <span key={line} className={styles.line}>
              {line.slice(0, typed)}
              {hasCaret && (
                <span className={count < total ? styles.caret : styles.caretDone} />
              )}
              <span className={styles.pending}>{line.slice(typed)}</span>
            </span>
          )
        })}
      </span>
    </>
  )
}
