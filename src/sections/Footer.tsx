import { motion } from 'framer-motion'
import { Instagram } from 'lucide-react'

const quickLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Timings', href: '#timings' },
  { label: 'Contact', href: '#contact' },
]

const instaImages = [
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200&q=60',
  'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=200&q=60',
  'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=200&q=60',
  'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=200&q=60',
]

export default function Footer({ theme }: { theme: 'light' | 'dark' }) {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer
      data-section-theme={theme}
      className="pt-16 pb-6 bg-surface-warm dark:bg-surface-deepest border-t border-accent"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-3 gap-12 md:gap-8 mb-14">
          {/* LEFT — Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center">
                <span className="font-display font-bold text-[#1A3A2A] text-sm">
                  PF
                </span>
              </div>
              <span className="font-display font-semibold text-xl text-accent">
                Power Fitness
              </span>
            </div>
            <p className="font-body italic text-sm text-txt-muted mb-3">
              Where Discipline Meets Luxury
            </p>
            <p className="font-body text-sm text-txt-muted/70 max-w-xs leading-relaxed">
              Noida Sector 18's premier fitness destination. AC gym floor,
              certified trainers, and a community that transforms.
            </p>
          </div>

          {/* CENTER — Quick Links */}
          <div>
            <p className="section-badge font-body font-medium text-[10px] uppercase tracking-badge text-accent mb-6">
              Quick Links
            </p>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="font-body text-[14px] text-txt-dark dark:text-txt-light hover:text-accent transition-colors duration-200 bg-transparent border-none cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href="https://instagram.com/gymhandle"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-body text-[14px] text-txt-dark dark:text-txt-light hover:text-accent transition-colors duration-200 no-underline"
                >
                  <Instagram className="w-4 h-4" />
                  @gymhandle
                </a>
              </li>
            </ul>
          </div>

          {/* RIGHT — Instagram Grid */}
          <div>
            <p className="section-badge font-body font-medium text-[10px] uppercase tracking-badge text-accent mb-6">
              Follow Us
            </p>
            <div className="grid grid-cols-2 gap-2">
              {instaImages.map((img, i) => (
                <a
                  key={i}
                  href="https://instagram.com/gymhandle"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative aspect-square overflow-hidden rounded-editorial group"
                >
                  <img
                    src={img}
                    alt={`Instagram ${i + 1}`}
                    className="w-full h-full object-cover brightness-[0.4] group-hover:brightness-100 transition-all duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-accent transition-colors duration-300 rounded-editorial" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[rgba(26,58,42,0.12)] dark:border-[rgba(245,242,236,0.08)] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-txt-muted dark:text-txt-light/50">
            © {new Date().getFullYear()} Power Fitness. All rights reserved.
          </p>
          <p className="font-body text-xs text-txt-muted dark:text-txt-light/50">
            Website by{' '}
            <a
              href="https://vayradigital.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-accent/80 transition-colors no-underline"
            >
              Vayra Digital Agency
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
