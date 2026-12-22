import { useEffect, useState } from 'react'

// Devuelve el id de la sección que cruza la franja central de la ventana.
// Al llegar al final de la página se marca la última sección, aunque sea
// demasiado corta para alcanzar esa franja.
export function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  const key = ids.join('|')

  useEffect(() => {
    const elements = key
      .split('|')
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    if (elements.length === 0) return undefined

    const visible = new Map()
    const atBottom = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2

    const update = () => {
      if (atBottom()) {
        setActive(elements.at(-1).id)
        return
      }
      const current = elements.find((el) => visible.get(el.id))
      setActive(current ? current.id : null)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible.set(entry.target.id, entry.isIntersecting)
        }
        update()
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    elements.forEach((el) => observer.observe(el))
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
    }
  }, [key])

  return active
}
