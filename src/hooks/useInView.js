import { useEffect, useState } from 'react'

// Pasa a `true` la primera vez que el elemento entra en pantalla y ya no cambia.
export function useInView(ref, threshold = 0) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setInView(true)
        observer.disconnect()
      },
      { threshold },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref, threshold])

  return inView
}
