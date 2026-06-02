import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import SectionBadge from '../components/SectionBadge'
import MagneticButton from '../components/MagneticButton'
import { Star } from 'lucide-react'

const heroWords1 = ['Power', 'Fitness']
const heroWords2 = ['Where', 'Discipline', 'Meets', 'Luxury']

export default function Hero({ theme }: { theme: 'light' | 'dark' }) {
  const [showScroll, setShowScroll] = useState(true)

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY < 80)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      data-section-theme={theme}
      className="relative min-h-screen flex items-center grain-texture overflow-hidden bg-surface-light dark:bg-surface-dark"
    >
      {/* Content wrapper */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-10 flex items-center">
        {/* Left side — 55% */}
        <div className="w-full lg:w-[55%] py-32 md:py-0">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            <SectionBadge text="Noida Sector 18's Premier Gym" dark />
          </motion.div>

          {/* H1 Line 1 — Gym Name */}
          <h1 className="mt-6">
            <span className="block">
              {heroWords1.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 2.1 + i * 0.1,
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block font-display font-bold text-display-mobile md:text-[80px] md:leading-[1.05] text-txt-dark dark:text-txt-light mr-4 tracking-display"
                >
                  {word}
                </motion.span>
              ))}
            </span>
            {/* H1 Line 2 — Tagline */}
            <span className="block mt-1">
              {heroWords2.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 2.3 + i * 0.1,
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block font-display font-bold text-display-mobile md:text-[80px] md:leading-[1.05] text-accent mr-4 tracking-display"
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </h1>

          {/* Gold line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 2.8, duration: 0.6 }}
            className="w-[60px] h-[1px] bg-accent origin-left mt-8"
          />

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3 }}
            className="mt-6 font-body text-[17px] text-txt-dark/65 dark:text-txt-light/65 max-w-md leading-relaxed"
          >
            Certified trainers. AC Gym Floor. Real results.
          </motion.p>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.2 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <MagneticButton variant="primary" onClick={() => scrollTo('#contact')}>
              Start Training Today
            </MagneticButton>
            <MagneticButton variant="ghost" onClick={() => scrollTo('#services')}>
              Explore Facility
            </MagneticButton>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.5 }}
            className="mt-10 flex items-center gap-4 text-accent font-body font-medium text-xs"
          >
            <span className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-accent text-accent" />
              500+ Members
            </span>
            <span className="w-1 h-1 rounded-full bg-accent/40" />
            <span>Est. 2018</span>
          </motion.div>
        </div>

        {/* Right side — 45% (Desktop only) */}
        <div className="hidden lg:block w-[45%] relative">
          {/* Gold vertical line */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-20 bg-accent z-10" />

          {/* Hero image */}
          <div className="ml-4 h-[85vh] overflow-hidden relative">
            <div
              className="w-full h-full ken-burns bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80')`,
              }}
            />
            {/* REPLACE_WITH_CLIENT_PHOTO */}
          </div>
        </div>
      </div>

      {/* Mobile background image */}
      <div
        className="lg:hidden absolute inset-0 bg-cover bg-center opacity-10 dark:opacity-30"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=60')`,
        }}
      />

      {/* Bottom gold line divider */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-accent/60" />

      {/* Scroll Indicator — bottom left */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showScroll ? 1 : 0 }}
        className="absolute bottom-8 left-10 flex flex-col items-center gap-2 z-10 hidden md:flex"
      >
        <span className="font-body text-[10px] uppercase tracking-badge text-accent">
          Scroll
        </span>
        <motion.div
          className="w-[1px] h-6 bg-accent"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
