import { brandIcons, fallbackIcons } from './icons.js'

// Logo de una tecnología con su color de marca. Las marcas negras no declaran
// color y heredan el del texto, para que se vean en ambos temas.
export function TechIcon({ icon, size = 16, className }) {
  const brand = brandIcons[icon]
  const fallback = fallbackIcons[icon]
  const glyph = brand ?? fallback
  if (!glyph) return null

  const common = {
    className,
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    style: glyph.hex ? { '--brand': `#${glyph.hex}` } : undefined,
    'aria-hidden': 'true',
    focusable: 'false',
  }

  if (glyph.stroke) {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round">
        <path d={glyph.path} />
      </svg>
    )
  }

  return (
    <svg {...common} fill="currentColor">
      <path d={glyph.path} />
    </svg>
  )
}
