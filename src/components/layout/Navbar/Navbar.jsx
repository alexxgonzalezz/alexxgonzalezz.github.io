import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { sections } from '../../../data/navigation.js'
import { languages } from '../../../data/i18n/index.js'
import { site } from '../../../data/site.js'
import { useActiveSection } from '../../../hooks/useActiveSection.js'
import { useLanguage } from '../../../hooks/useLanguage.js'
import { useTheme } from '../../../hooks/useTheme.js'
import { Icon } from '../../ui/Icon/Icon.jsx'
import { Garland, SantaHat } from '../../ui/Festive/Garland.jsx'
import styles from './Navbar.module.css'

const SECTION_IDS = sections.map((section) => section.id)

// Coloca el subrayado bajo el enlace activo. Solo se desliza si ya estaba visible.
function placeIndicator(nav, indicator, slide) {
  const link = nav.querySelector('[aria-current]')
  if (!link) {
    delete indicator.dataset.visible
    return
  }
  const jump = !slide || !('visible' in indicator.dataset)
  if (jump) indicator.style.transition = 'none'
  indicator.style.setProperty('--left', `${link.offsetLeft}px`)
  indicator.style.setProperty('--width', `${link.offsetWidth}px`)
  if (jump) {
    // Fuerza el cálculo de estilos para que el salto no se anime.
    void indicator.offsetWidth
    indicator.style.transition = ''
  }
  indicator.dataset.visible = ''
}

export function Navbar({ festive, onToggleFestive }) {
  const { t, lang, setLang } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const active = useActiveSection(SECTION_IDS)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useRef(null)
  const indicatorRef = useRef(null)

  useLayoutEffect(() => {
    placeIndicator(navRef.current, indicatorRef.current, true)
  }, [active])

  // El ancho de los enlaces cambia con el idioma y al cargar la fuente.
  useEffect(() => {
    const nav = navRef.current
    const observer = new ResizeObserver(() => placeIndicator(nav, indicatorRef.current, false))
    nav.querySelectorAll('li').forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const onResize = () => {
      if (window.matchMedia('(min-width: 901px)').matches) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  // Centro del botón, no del puntero: funciona igual con teclado.
  const onToggleTheme = (event) => {
    const box = event.currentTarget.getBoundingClientRect()
    toggleTheme({ x: box.left + box.width / 2, y: box.top + box.height / 2 })
  }

  return (
    <header
      className={styles.header}
      data-scrolled={scrolled || menuOpen ? '' : undefined}
    >
      <a className={styles.skip} href="#contenido">
        {t.skipLink}
      </a>

      <div className={styles.bar}>
        <a href="#inicio" className={styles.monogram} aria-label={`${site.name}, ${t.nav.home}`}>
          {festive && <SantaHat />}
          {site.monogram}
        </a>

        <nav
          ref={navRef}
          id="nav-links"
          className={styles.nav}
          aria-label={t.nav.label}
          data-open={menuOpen ? '' : undefined}
        >
          <ul className={styles.links}>
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className={styles.link}
                  aria-current={active === section.id ? 'location' : undefined}
                  onClick={closeMenu}
                >
                  {t.nav[section.key]}
                </a>
              </li>
            ))}
          </ul>
          <span ref={indicatorRef} className={styles.indicator} aria-hidden="true" />
        </nav>

        <div className={styles.controls}>
          <div className={styles.langSwitch} role="group" aria-label={t.nav.language}>
            {languages.map((language) => (
              <button
                key={language.code}
                type="button"
                lang={language.code}
                className={styles.langButton}
                aria-pressed={lang === language.code}
                aria-label={language.name}
                onClick={() => setLang(language.code)}
              >
                {language.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`${styles.iconButton} ${styles.festiveButton}`}
            onClick={onToggleFestive}
            aria-pressed={festive}
            aria-label={t.nav.festive}
            title={t.nav.festive}
          >
            <Icon name="snowflake" />
          </button>

          <button
            type="button"
            className={styles.iconButton}
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>

          <button
            type="button"
            className={`${styles.iconButton} ${styles.menuButton}`}
            aria-expanded={menuOpen}
            aria-controls="nav-links"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </div>

      {festive && <Garland />}
    </header>
  )
}
