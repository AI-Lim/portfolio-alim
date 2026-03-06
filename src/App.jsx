import Navbar  from './components/Navbar'
import Hero    from './sections/Hero'
import About   from './sections/About'
import Universe from './sections/Universe'
import Projects from './sections/Projects'
import Services from './sections/Services'
import Blog    from './sections/Blog'
import Contact from './sections/Contact'
import Footer  from './sections/Footer'
import Skills from './sections/Skills'
import Ventures from './sections/Ventures'

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Universe />
        <Skills />
        <Ventures />
        <Projects />
        
        <Services />
        <Blog />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
