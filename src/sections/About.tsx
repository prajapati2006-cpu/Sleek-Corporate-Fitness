import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionBadge from '../components/SectionBadge'
import MagneticButton from '../components/MagneticButton'
import { Wind, Award, Salad, Clock } from 'lucide-react'

const usps = [
  { icon: Wind, text: 'AC Gym Floor' },
  { icon: Award, text: 'Certified Trainers' },
  { icon: Salad, text: 'Free Diet Consultation' },
  { icon: Clock, text: 'Operating Since 2018' },
]

export default function About({ theme }: { theme: 'light' | 'dark' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section
      id="about"
      data-section-theme={theme}
      className="relative overflow-hidden bg-surface-warm dark:bg-surface-dark"
      ref={ref}
    >
      <div className="flex flex-col lg:flex-row min-h-[600px]">
        {/* LEFT — Image Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="w-full lg:w-1/2 relative min-h-[400px] lg:min-h-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80')`,
            }}
          >
            {/* REPLACE_WITH_CLIENT_PHOTO */}
          </div>

          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/90 via-transparent to-transparent" />

          {/* Floating "Est." card */}
          <div className="absolute bottom-8 left-8 bg-accent px-6 py-4 z-10">
            <p className="font-display font-bold text-2xl text-[#1A3A2A] leading-tight">
              Est. 2018
            </p>
            <p className="font-body text-xs text-[#1A3A2A]/80 mt-1">
              Trusted by 500+ members
            </p>
          </div>
        </motion.div>

        {/* RIGHT — Content Column */}
        <div className="w-full lg:w-1/2 py-16 lg:py-20 px-8 lg:pl-20 lg:pr-12 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionBadge text="Our Story" />
            <h2 className="mt-4 font-display font-semibold text-h2-mobile md:text-h2 text-txt-dark dark:text-txt-light">
              More Than a Gym.
              <br />A Community.
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              delay: 0.15,
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 font-body text-base text-txt-muted dark:text-txt-light/70 leading-relaxed max-w-lg"
          >
            Power Fitness has been the fitness home of Noida Sector 18 since
            2018. We believe in building not just bodies, but habits, confidence,
            and a supportive community that keeps you coming back.
          </motion.p>

          {/* USP rows */}
          <div className="mt-8 space-y-4">
            {usps.map((usp, i) => {
              const Icon = usp.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    delay: 0.3 + i * 0.1,
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-center gap-4 pl-4 border-l-2 border-accent py-2"
                >
                  <Icon className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="font-body text-[15px] text-txt-dark dark:text-txt-light">
                    {usp.text}
                  </span>
                </motion.div>
              )
            })}
          </div>

          {/* Quote block */}
          <motion.blockquote
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              delay: 0.7,
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-8 pl-6 border-l-[3px] border-accent bg-accent/[0.08] py-5 px-6 rounded-r-editorial"
          >
            <p className="font-display font-semibold italic text-xl text-primary dark:text-accent leading-snug">
              "We don't just build bodies. We build discipline."
            </p>
          </motion.blockquote>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9 }}
            className="mt-10"
          >
            <MagneticButton
              variant="primary"
              onClick={() =>
                document
                  .querySelector('#contact')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Join Our Community
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
