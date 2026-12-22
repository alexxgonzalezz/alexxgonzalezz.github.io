import { Footer } from './components/layout/Footer/Footer.jsx'
import { Navbar } from './components/layout/Navbar/Navbar.jsx'
import { Hero } from './components/sections/Hero/Hero.jsx'
import { Stack } from './components/sections/Stack/Stack.jsx'
import { Section } from './components/ui/Section/Section.jsx'
import { useLanguage } from './hooks/useLanguage.js'

function App() {
  const { t } = useLanguage()

  return (
    <>
      <Navbar />
      <main id="contenido">
        <Hero />
        <Stack />
        <Section id="proyectos" title={t.projects.title} />
        <Section id="sobre-mi" title={t.about.title} />
        <Section id="contacto" title={t.contact.title} />
      </main>
      <Footer />
    </>
  )
}

export default App
