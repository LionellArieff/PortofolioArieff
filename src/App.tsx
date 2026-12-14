import { useEffect, useState } from 'react'
import { LanguageProvider } from './context/LanguageContext'
import IntroLoader from './components/IntroLoader'
import TopographicBg from './components/TopographicBg'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import GlassFolders from './components/GlassFolders'
import ScrollKineticBanner from './components/ScrollKineticBanner'
import Projects from './components/Projects'
import Certificates from './components/Certificates'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'

function App() {
  const [introDone, setIntroDone] = useState(false)
  const [heroRevealed, setHeroRevealed] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )

    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    revealElements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <LanguageProvider>
      {!introDone && (
        <IntroLoader
          onRevealStart={() => setHeroRevealed(true)}
          onComplete={() => setIntroDone(true)}
        />
      )}
      <div className="relative min-h-screen bg-[#0E0B09] text-cream-50 noise-overlay">
        <TopographicBg />
        <ScrollProgress />
        <Navbar />
        <main className="relative z-10">
          <Hero introReady={heroRevealed} />
          <About />
          <Experience />
          <GlassFolders />
          <ScrollKineticBanner />
          <Projects />
          <Certificates />
          <Contact />
        </main>
        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </LanguageProvider>
  )
}

export default App
