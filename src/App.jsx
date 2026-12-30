import { useEffect, useState } from 'react'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [appState, setAppState] = useState('intro')

  useEffect(() => {
    if (appState !== 'portfolio') {
      const previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => { document.body.style.overflow = previousOverflow }
    }

    // Honour direct links once the visitor has chosen to enter.
    const frame = requestAnimationFrame(() => {
      document.getElementById('main-content')?.focus({ preventScroll: true })
      if (!window.location.hash) {
        window.scrollTo({ top: 0, behavior: 'instant' })
        return
      }
      try {
        const id = decodeURIComponent(window.location.hash.slice(1))
        document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' })
      } catch {
        // Malformed URL fragments should not interrupt rendering.
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [appState])

  return (
    <>
      {appState !== 'portfolio' && (
        <Preloader
          onEnter={() => setAppState('entering')}
          onExitComplete={() => setAppState('portfolio')}
        />
      )}
      {appState !== 'intro' && (
        <div inert={appState === 'entering'}>
          <a className="skip-link" href="#main-content">Skip to content</a>
          <Navbar />
          <main id="main-content" tabIndex={-1}>
            <Hero />
            <About />
            <Experience />
            <Skills />
            <Projects />
            <Certifications />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </>
  )
}

export default App
