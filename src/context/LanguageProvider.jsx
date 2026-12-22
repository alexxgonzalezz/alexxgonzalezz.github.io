import { useCallback, useEffect, useMemo, useState } from 'react'
import { LanguageContext } from './LanguageContext.js'
import { dictionaries, DEFAULT_LANG } from '../data/i18n/index.js'

function getInitialLang() {
  try {
    const saved = localStorage.getItem('lang')
    if (saved && saved in dictionaries) return saved
  } catch {
    // Sin almacenamiento: idioma por defecto.
  }
  return DEFAULT_LANG
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('lang', lang)
    } catch {
      // Sin almacenamiento: el idioma solo dura esta visita.
    }
  }, [lang])

  // Devuelve la versión del idioma activo de un campo { es, en }.
  // Acepta también cadenas sin traducir (nombres propios, tecnologías).
  const pick = useCallback(
    (field) => {
      if (field == null || typeof field !== 'object') return field
      return field[lang] ?? field[DEFAULT_LANG]
    },
    [lang],
  )

  const value = useMemo(
    () => ({ lang, setLang, t: dictionaries[lang], pick }),
    [lang, pick],
  )

  return <LanguageContext value={value}>{children}</LanguageContext>
}
