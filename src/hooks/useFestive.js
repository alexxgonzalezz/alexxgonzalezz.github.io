import { useState } from 'react'

const KEY = 'festive-mode'

// Modo navideño, activado por defecto. Solo se guarda si el visitante lo cambia.
export function useFestive() {
  const [festive, setFestive] = useState(() => {
    try {
      return localStorage.getItem(KEY) !== 'off'
    } catch {
      return true
    }
  })

  const toggle = () => {
    setFestive(!festive)
    try {
      localStorage.setItem(KEY, festive ? 'off' : 'on')
    } catch {
      // Sin almacenamiento, la elección dura lo que la visita.
    }
  }

  return [festive, toggle]
}
