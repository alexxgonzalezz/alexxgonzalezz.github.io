import { useEffect, useState } from 'react'

// Modo navideño, desactivado por defecto y recordado en este navegador.
export function useFestive() {
  const [festive, setFestive] = useState(() => {
    try {
      return localStorage.getItem('festive') === 'on'
    } catch {
      return false
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('festive', festive ? 'on' : 'off')
    } catch {
      // Sin almacenamiento, la elección dura lo que la visita.
    }
  }, [festive])

  return [festive, () => setFestive((value) => !value)]
}
