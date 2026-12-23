import { useEffect, useRef } from 'react'
import styles from './GridGlow.module.css'

const ENABLED =
  '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

// Ilumina la rejilla del fondo alrededor del ratón. Escribe la posición
// directamente en el elemento para no renderizar React en cada movimiento.
export function GridGlow() {
  const ref = useRef(null)

  useEffect(() => {
    if (!window.matchMedia(ENABLED).matches) return undefined
    const glow = ref.current
    const root = document.documentElement
    let frame = 0
    let x = 0
    let y = 0

    const paint = () => {
      frame = 0
      glow.style.setProperty('--x', `${x}px`)
      glow.style.setProperty('--y', `${y}px`)
      glow.dataset.on = ''
    }
    const onMove = (event) => {
      if (event.pointerType === 'touch') return
      x = event.clientX
      y = event.clientY
      frame ||= requestAnimationFrame(paint)
    }
    const onLeave = () => {
      cancelAnimationFrame(frame)
      frame = 0
      delete glow.dataset.on
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    root.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <div ref={ref} className={styles.glow} aria-hidden="true" />
}
