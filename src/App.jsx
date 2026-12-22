import { Section } from './components/ui/Section/Section.jsx'
import { Button } from './components/ui/Button/Button.jsx'
import { useLanguage } from './hooks/useLanguage.js'
import { useTheme } from './hooks/useTheme.js'

function App() {
  const { t, lang, setLang } = useLanguage()
  const { theme, toggleTheme } = useTheme()

  return (
    <main id="contenido">
      <Section id="stack" title={t.stack.title} intro={t.stack.intro}>
        <Button variant="secondary" onClick={toggleTheme} icon={theme === 'dark' ? 'sun' : 'moon'}>
          {theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark}
        </Button>{' '}
        <Button variant="text" onClick={() => setLang(lang === 'es' ? 'en' : 'es')}>
          {lang === 'es' ? 'EN' : 'ES'}
        </Button>
      </Section>
      <Section id="proyectos" title={t.projects.title} />
      <Section id="sobre-mi" title={t.about.title} />
      <Section id="contacto" title={t.contact.title} />
    </main>
  )
}

export default App
