import { Footer } from './components/layout/Footer/Footer.jsx'
import { Navbar } from './components/layout/Navbar/Navbar.jsx'
import { Hero } from './components/sections/Hero/Hero.jsx'
import { Stack } from './components/sections/Stack/Stack.jsx'
import { Experience } from './components/sections/Experience/Experience.jsx'
import { Projects } from './components/sections/Projects/Projects.jsx'
import { About } from './components/sections/About/About.jsx'
import { Contact } from './components/sections/Contact/Contact.jsx'

function App() {
  return (
    <>
      <Navbar />
      <main id="contenido">
        <Hero />
        <Stack />
        <Experience />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
