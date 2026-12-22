import { brandIcons, fallbackIcons } from './icons.js'

// Logo monocromo de una tecnología; hereda el color del texto.
export function TechIcon({ icon, size = 16, className }) {
  const brand = brandIcons[icon]
  const fallback = fallbackIcons[icon]
  if (!brand && !fallback) return null

  const common = {
    className,
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    'aria-hidden': 'true',
    focusable: 'false',
  }

  if (fallback?.stroke) {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round">
        <path d={fallback.path} />
      </svg>
    )
  }

  return (
    <svg {...common} fill="currentColor">
      <path d={brand ?? fallback.path} />
    </svg>
  )
}
