import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import { About, Skills, Experience, Services, Contact, Footer } from './components/Sections'

export default function App() {
  return (
    <>
      {/* Animated colour blobs behind the frosted glass */}
      <div className="bg" aria-hidden="true">
        <span className="blob b1" />
        <span className="blob b2" />
        <span className="blob b3" />
        <span className="beam" />
        <span className="grid-overlay" />
      </div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
