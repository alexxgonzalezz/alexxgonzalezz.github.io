import { use } from 'react'
import { LanguageContext } from '../context/LanguageContext.js'

export function useLanguage() {
  const context = use(LanguageContext)
  if (!context) throw new Error('useLanguage debe usarse dentro de <LanguageProvider>')
  return context
}
