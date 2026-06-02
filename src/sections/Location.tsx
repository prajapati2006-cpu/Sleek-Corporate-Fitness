import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import MagneticButton from '../components/MagneticButton'
import { MapPin, Navigation } from 'lucide-react'

export default function Location({ theme }: { theme: 'light' | 'dark' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section
      id="location"
      data-section-theme={theme}
      className="py-20 md:py-28 grain-texture bg-surface-light dark:bg-surface-dark"
      ref={ref}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-semibold text-h2-mobile md:text-h2 text-txt-dark dark:text-txt-light text-center mb-10"
        >
          Find <span className="text-accent">Power Fitness</span>
        </motion.h2>

        {/* Info strip above map */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            delay: 0.15,
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-primary rounded-t-editorial px-6 py-4 border border-[rgba(201,168,76,0.35)] border-b-0"
        >
          <div className="flex items-center gap-3 text-txt-light">
            <MapPin className="w-5 h-5 text-accent flex-shrink-0" />
            <span className="font-body text-[15px]">
              Plot 12, Sector 18, Noida, UP 201301
            </span>
          </div>
          <MagneticButton
            variant="ghost"
            href="https://maps.google.com/?q=Plot+12+Sector+18+Noida+UP+201301"
            className="!py-2.5 !px-5 !text-xs"
          >
            <span className="flex items-center gap-2">
              <Navigation className="w-3.5 h-3.5" />
              Get Directions
            </span>
          </MagneticButton>
        </motion.div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            delay: 0.3,
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="border border-[rgba(201,168,76,0.35)] border-t-0 rounded-b-editorial overflow-hidden"
        >
          <iframe
            title="Power Fitness Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.3!2d77.3229!3d28.5700!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM0JzEyLjAiTiA3N8KwMTknMjIuNCJF!5e0!3m2!1sen!2sin!4v1"
            width="100%"
            height="400"
            style={{
              border: 0,
              filter: theme === 'dark' ? 'invert(90%) hue-rotate(180deg) brightness(0.95) contrast(0.9)' : 'none'
            }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  )
}
