import { useLanguage } from '../../../hooks/useLanguage.js'
import styles from './CaseStudy.module.css'

// Muestra `text` enlazando cada aparición de los términos de `references`.
export function LinkedText({ text, references = [] }) {
  const { t } = useLanguage()
  if (!references.length) return text

  // Los términos no llevan caracteres especiales de expresión regular.
  const pattern = new RegExp(`(${references.map((ref) => ref.term).join('|')})`)

  return text.split(pattern).map((part, index) => {
    const reference = references.find((ref) => ref.term === part)
    if (!reference) return part
    return (
      <a key={index} className={styles.reference} href={reference.url} target="_blank" rel="noopener noreferrer">
        {part}
        <span className="visually-hidden"> {t.externalHint}</span>
      </a>
    )
  })
}
