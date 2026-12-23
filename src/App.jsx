import { Footer } from './components/layout/Footer/Footer.jsx'
import { Navbar } from './components/layout/Navbar/Navbar.jsx'
import { Hero } from './components/sections/Hero/Hero.jsx'
import { Stack } from './components/sections/Stack/Stack.jsx'
import { Experience } from './components/sections/Experience/Experience.jsx'
import { Projects } from './components/sections/Projects/Projects.jsx'
import { Contact } from './components/sections/Contact/Contact.jsx'
import { GridGlow } from './components/ui/GridGlow/GridGlow.jsx'
import { Snow } from './components/ui/Festive/Snow.jsx'
import { useFestive } from './hooks/useFestive.js'

function App() {
  const [festive, toggleFestive] = useFestive()

  return (
    <>
      <GridGlow />
      <Navbar festive={festive} onToggleFestive={toggleFestive} />
      <main id="contenido">
        <Hero />
        <Stack />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
      {festive && <Snow />}
    </>
  )
}

export default App
