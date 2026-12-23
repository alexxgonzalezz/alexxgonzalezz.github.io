import { useCallback, useEffect, useMemo, useState } from 'react'
import { flushSync } from 'react-dom'
import { ThemeContext } from './ThemeContext.js'

const THEME_COLORS = { dark: '#0A0F1C', light: '#EEF2F3' }

const REVEAL_MS = 450

// index.html fija data-theme antes del primer pintado.
function currentTheme() {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(currentTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', THEME_COLORS[theme])
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Sin almacenamiento disponible: el tema solo dura esta visita.
    }
  }, [theme])

  // `origin` es el punto { x, y } desde el que se extiende el tema nuevo.
  const toggleTheme = useCallback((origin) => {
    const swap = () => {
      const next = currentTheme() === 'dark' ? 'light' : 'dark'
      document.documentElement.dataset.theme = next
      flushSync(() => setTheme(next))
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!origin || !document.startViewTransition || reducedMotion) {
      swap()
      return
    }

    const { x, y } = origin
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    )
    document
      .startViewTransition(swap)
      .ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          {
            duration: REVEAL_MS,
            easing: 'ease-in-out',
            pseudoElement: '::view-transition-new(root)',
          },
        )
      })
      .catch(() => {
        // Transición omitida (por ejemplo, doble clic): el tema cambia igualmente.
      })
  }, [])

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme])

  return <ThemeContext value={value}>{children}</ThemeContext>
}
