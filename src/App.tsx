import { useState, useEffect } from 'react'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import WhatsAppButton from './components/WhatsAppButton'
import Hero from './sections/Hero'
import Services from './sections/Services'
import Stats from './sections/Stats'
import About from './sections/About'
import Timings from './sections/Timings'
import Pricing from './sections/Pricing'
import Testimonials from './sections/Testimonials'
import Contact from './sections/Contact'
import Location from './sections/Location'
import Footer from './sections/Footer'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme')
      if (saved === 'light' || saved === 'dark') return saved
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      return prefersDark ? 'dark' : 'light'
    }
    return 'dark'
  })

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 1900)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const root = window.document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
      root.classList.remove('light')
    } else {
      root.classList.add('light')
      root.classList.remove('dark')
    }
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <>
      <LoadingScreen />

      {/* Prevent scroll during loading */}
      <div
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.5s ease',
          overflow: loaded ? 'visible' : 'hidden',
        }}
      >
        <Navbar theme={theme} onToggle={toggleTheme} />

        <main>
          {/* Section 1 — Hero (Dark) */}
          <Hero theme={theme} />

          {/* Section 2 — Services (Light) */}
          <Services theme={theme} />

          {/* Section 3 — Stats (Dark, Full Green) */}
          <Stats theme={theme} />

          {/* Section 4 — About (Light, Warm) */}
          <About theme={theme} />

          {/* Section 5 — Timings (Dark) */}
          <Timings theme={theme} />

          {/* Section 6 — Pricing (Light) */}
          <Pricing theme={theme} />

          {/* Section 7 — Testimonials (Dark, Full Green) */}
          <Testimonials theme={theme} />

          {/* Section 8 — Contact (Light, Warm) */}
          <Contact theme={theme} />

          {/* Section 9 — Location (Dark) */}
          <Location theme={theme} />
        </main>

        {/* Section 10 — Footer (Deepest Dark) */}
        <Footer theme={theme} />

        {/* Floating WhatsApp Button */}
        <WhatsAppButton />
      </div>
    </>
  )
}
