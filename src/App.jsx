import { Footer } from './components/layout/Footer/Footer.jsx'
import { Navbar } from './components/layout/Navbar/Navbar.jsx'
import { Hero } from './components/sections/Hero/Hero.jsx'
import { Stack } from './components/sections/Stack/Stack.jsx'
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
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
