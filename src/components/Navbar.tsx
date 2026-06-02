import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, MessageCircle } from 'lucide-react'
import MagneticButton from './MagneticButton'
import ThemeToggle from './ThemeToggle'

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Timings', href: '#timings' },
  { label: 'Contact', href: '#contact' },
]

interface NavbarProps {
  theme: 'light' | 'dark'
  onToggle: () => void
}

export default function Navbar({ theme, onToggle }: NavbarProps) {
  const [isDark, setIsDark] = useState(true)
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const checkSection = useCallback(() => {
    const sections = document.querySelectorAll('[data-section-theme]')
    const scrollY = window.scrollY + 80

    sections.forEach((section) => {
      const el = section as HTMLElement
      const top = el.offsetTop
      const bottom = top + el.offsetHeight
      if (scrollY >= top && scrollY < bottom) {
        setIsDark(el.dataset.sectionTheme === 'dark')
      }
    })

    setIsScrolled(window.scrollY > 20)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', checkSection, { passive: true })
    checkSection()
    return () => window.removeEventListener('scroll', checkSection)
  }, [checkSection, theme])

  const scrollTo = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ delay: 1.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isDark
            ? isScrolled
              ? 'bg-surface-dark/80 backdrop-blur-xl border-b border-white/[0.05]'
              : 'bg-transparent'
            : isScrolled
            ? 'bg-white/90 backdrop-blur-xl border-b border-[rgba(26,58,42,0.08)]'
            : 'bg-white border-b border-[rgba(26,58,42,0.08)]'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between h-[72px]">
          {/* Left: Logo + Name */}
          <a href="#hero" onClick={() => scrollTo('#hero')} className="flex items-center gap-3">
            <div className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center">
              <span className="font-display font-bold text-[#1A3A2A] text-sm">PF</span>
            </div>
            <span className="font-display font-semibold text-xl text-accent">
              Power Fitness
            </span>
          </a>

          {/* Center: Nav Links (desktop) */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className={`gold-underline font-body font-medium text-[13px] uppercase tracking-nav transition-colors duration-200 cursor-pointer bg-transparent border-none ${
                  isDark
                    ? 'text-txt-light hover:text-accent'
                    : 'text-txt-dark hover:text-accent'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right: Join Now + WhatsApp (desktop) */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-accent/80 transition-colors ml-1"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            <MagneticButton
              variant="primary"
              onClick={() => scrollTo('#contact')}
              className="!py-3 !px-6 !text-xs"
            >
              Join Now
            </MagneticButton>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-accent p-2 bg-transparent border-none cursor-pointer"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-[55]"
              onClick={() => setMobileOpen(false)}
            />

            {/* Drawer from right */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-[360px] z-[60] flex flex-col"
              style={{
                background: 'linear-gradient(180deg, #111A14 0%, #1A3A2A 100%)',
              }}
            >
              {/* Close button */}
              <div className="flex justify-end p-6">
                <button
                  onClick={() => setMobileOpen(false)}
                  className="text-accent bg-transparent border-none cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-7 h-7" />
                </button>
              </div>

              {/* Links */}
              <div className="flex flex-col gap-1 px-8 flex-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.button
                    key={link.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => scrollTo(link.href)}
                    className="font-display font-semibold text-3xl text-txt-light hover:text-accent transition-colors py-3 text-left bg-transparent border-none cursor-pointer"
                  >
                    {link.label}
                  </motion.button>
                ))}
              </div>

              {/* Bottom WhatsApp button */}
              <div className="p-8">
                <MagneticButton
                  variant="primary"
                  href="https://wa.me/919876543210"
                  fullWidth
                >
                  WhatsApp Us
                </MagneticButton>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
