import { useEffect, useState } from 'react'
import { sections } from '../../../data/navigation.js'
import { languages } from '../../../data/i18n/index.js'
import { site } from '../../../data/site.js'
import { useActiveSection } from '../../../hooks/useActiveSection.js'
import { useLanguage } from '../../../hooks/useLanguage.js'
import { useTheme } from '../../../hooks/useTheme.js'
import { Icon } from '../../ui/Icon/Icon.jsx'
import styles from './Navbar.module.css'

const SECTION_IDS = sections.map((section) => section.id)

export function Navbar() {
  const { t, lang, setLang } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const active = useActiveSection(SECTION_IDS)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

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
      if (window.matchMedia('(min-width: 1001px)').matches) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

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
          {site.monogram}
        </a>

        <nav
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
            className={styles.iconButton}
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>

          <a className={styles.cv} href={site.cv} download aria-label={t.nav.cvLabel}>
            {t.nav.cv}
          </a>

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
    </header>
  )
}
