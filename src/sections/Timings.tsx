import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionBadge from '../components/SectionBadge'
import MagneticButton from '../components/MagneticButton'
import { Clock } from 'lucide-react'

const timings = [
  { day: 'Monday – Saturday', time: '5:30 AM – 10:00 PM' },
  { day: 'Sunday', time: '7:00 AM – 2:00 PM' },
]

export default function Timings({ theme }: { theme: 'light' | 'dark' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section
      id="timings"
      data-section-theme={theme}
      className="relative overflow-hidden grain-texture bg-surface-light dark:bg-surface-dark"
      ref={ref}
    >
      <div className="flex flex-col lg:flex-row min-h-[550px]">
        {/* LEFT — Image (55%) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="w-full lg:w-[55%] relative min-h-[300px] lg:min-h-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&q=80')`,
            }}
          >
            {/* REPLACE_WITH_CLIENT_PHOTO */}
          </div>
          {/* CSS mask fade to dark */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to right, transparent 40%, var(--bg-dark) 100%)',
            }}
          />
        </motion.div>

        {/* RIGHT — Timing Card (45%) */}
        <div className="w-full lg:w-[45%] py-16 lg:py-20 px-8 lg:px-16 flex items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <SectionBadge text="We're Open" dark />
            <h2 className="mt-4 font-display font-semibold text-h2-mobile md:text-h2 text-txt-dark dark:text-txt-light mb-10">
              Ready When You Are
            </h2>

            {/* Glass timing card */}
            <div className="bg-white dark:bg-white/[0.04] backdrop-blur-xl border border-[rgba(26,58,42,0.12)] dark:border-white/[0.08] border-l-2 border-l-accent rounded-editorial p-8">
              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="relative w-8 h-8">
                  <Clock className="w-8 h-8 text-accent" />
                  {/* Animated second hand line */}
                  <div className="absolute top-1/2 left-1/2 w-[1px] h-3 bg-accent origin-bottom clock-hand -translate-x-1/2 -translate-y-full" />
                </div>
                <span className="font-body font-medium text-[11px] uppercase tracking-badge text-accent">
                  Hours
                </span>
              </div>

              {/* Timing rows */}
              <div className="space-y-0">
                {timings.map((t, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between py-4 border-b border-dashed border-[rgba(201,168,76,0.2)] last:border-b-0 hover:bg-accent/[0.06] transition-colors duration-200 px-2 -mx-2 rounded-sm"
                  >
                    <span className="font-body font-medium text-sm uppercase text-txt-dark dark:text-txt-light">
                      {t.day}
                    </span>
                    <span className="font-display font-semibold text-lg text-accent">
                      {t.time}
                    </span>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <p className="mt-5 font-body text-xs italic text-txt-muted dark:text-txt-light/60 text-center">
                Closed on National Holidays
              </p>
            </div>

            {/* CTA below card */}
            <div className="mt-8">
              <MagneticButton
                variant="ghost"
                onClick={() =>
                  document
                    .querySelector('#contact')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Visit Us Today
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
