import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import SectionBadge from '../components/SectionBadge'
import MagneticButton from '../components/MagneticButton'
import { Check, X, Shield, Phone, MessageCircle } from 'lucide-react'

const plans = [
  {
    name: 'Basic',
    monthly: 999,
    yearly: 849,
    popular: false,
    features: [
      { text: 'Gym Floor Access', included: true },
      { text: 'Cardio Zone', included: true },
      { text: 'Locker Room', included: true },
      { text: 'Free Parking', included: true },
      { text: 'Personal Training', included: false },
      { text: 'Diet Counseling', included: false },
      { text: 'Steam Room', included: false },
    ],
  },
  {
    name: 'Pro',
    monthly: 1499,
    yearly: 1274,
    popular: true,
    features: [
      { text: 'Gym Floor Access', included: true },
      { text: 'Cardio Zone', included: true },
      { text: 'Locker Room', included: true },
      { text: 'Free Parking', included: true },
      { text: 'Personal Training', included: true },
      { text: 'Diet Counseling', included: true },
      { text: 'Steam Room', included: false },
    ],
  },
  {
    name: 'Elite',
    monthly: 2499,
    yearly: 2124,
    popular: false,
    features: [
      { text: 'Gym Floor Access', included: true },
      { text: 'Cardio Zone', included: true },
      { text: 'Locker Room', included: true },
      { text: 'Free Parking', included: true },
      { text: 'Personal Training', included: true },
      { text: 'Diet Counseling', included: true },
      { text: 'Steam Room', included: true },
    ],
  },
]

function AnimatedPrice({ value, isPro }: { value: number; isPro: boolean }) {
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    let start = display
    const diff = value - start
    const steps = 20
    const stepDuration = 300 / steps
    let step = 0

    const interval = setInterval(() => {
      step++
      setDisplay(Math.round(start + diff * (step / steps)))
      if (step >= steps) clearInterval(interval)
    }, stepDuration)

    return () => clearInterval(interval)
  }, [value])

  return (
    <span
      className={`font-display font-bold text-[44px] ${
        isPro ? 'text-accent' : 'text-txt-dark dark:text-txt-light'
      }`}
    >
      ₹{display}
    </span>
  )
}

export default function Pricing({ theme }: { theme: 'light' | 'dark' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const [isYearly, setIsYearly] = useState(false)

  return (
    <section
      data-section-theme={theme}
      className="py-24 md:py-32 bg-surface-light dark:bg-surface-dark"
      ref={ref}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <SectionBadge text="Membership" />
          <h2 className="mt-4 font-display font-semibold text-h2-mobile md:text-h2 text-txt-dark dark:text-txt-light">
            Pick Your Plan
          </h2>

          {/* Toggle */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <span
              className={`font-body text-sm transition-colors ${
                !isYearly ? 'text-txt-dark dark:text-txt-light font-medium' : 'text-txt-muted'
              }`}
            >
              Monthly
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className={`relative w-[56px] h-[30px] rounded-full bg-primary cursor-pointer border-none transition-all`}
            >
              <motion.div
                className="absolute top-[3px] w-[24px] h-[24px] rounded-full bg-accent"
                animate={{ left: isYearly ? '29px' : '3px' }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              />
            </button>
            <span
              className={`font-body text-sm transition-colors ${
                isYearly ? 'text-txt-dark dark:text-txt-light font-medium' : 'text-txt-muted'
              }`}
            >
              Yearly
            </span>
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-0 items-center">
          {/* Mobile: reorder so Pro is first */}
          {[...plans]
            .sort((a, b) => {
              // On mobile (handled by CSS), Pro appears first
              return 0
            })
            .map((plan, i) => {
            const isPro = plan.popular
            const price = isYearly ? plan.yearly : plan.monthly

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: i * 0.12,
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative rounded-editorial p-8 ${
                  isPro
                    ? 'bg-primary border-2 border-accent md:scale-[1.04] md:z-10 md:-mx-2 shadow-2xl order-first md:order-none'
                    : `bg-white dark:bg-white/[0.04] border border-[rgba(26,58,42,0.12)] dark:border-white/[0.08] ${
                        plan.name === 'Elite' ? 'border-t-[3px] border-t-accent' : ''
                      }`
                }`}
              >
                {/* Most Popular badge */}
                {isPro && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-accent text-primary font-body font-medium text-[11px] uppercase tracking-caps px-4 py-1.5 rounded-full whitespace-nowrap">
                      ★ Most Popular
                    </span>
                  </div>
                )}

                {/* Plan name */}
                <h3
                  className={`font-display font-semibold text-xl mb-6 ${
                    isPro ? 'text-txt-light' : 'text-txt-dark dark:text-txt-light'
                  }`}
                >
                  {plan.name}
                </h3>

                {/* Price */}
                <div className="mb-1 flex items-baseline gap-1">
                  <AnimatedPrice value={price} isPro={isPro} />
                  <span
                    className={`font-body text-sm ${
                      isPro ? 'text-txt-light/60' : 'text-txt-muted'
                    }`}
                  >
                    /month
                  </span>
                </div>

                {/* Save badge */}
                <AnimatePresence>
                  {isYearly && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="inline-block bg-accent/20 text-accent font-body text-xs font-medium px-2 py-0.5 rounded-sm mb-4"
                    >
                      Save 15%
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* Divider */}
                <div
                  className={`h-[1px] my-6 ${
                    isPro ? 'bg-white/10' : 'bg-[rgba(26,58,42,0.08)]'
                  }`}
                />

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3">
                      {f.included ? (
                        <Check
                          className={`w-4 h-4 ${
                            isPro ? 'text-accent' : 'text-accent'
                          }`}
                        />
                      ) : (
                        <X
                          className={`w-4 h-4 ${
                            isPro ? 'text-txt-light/30' : 'text-txt-muted/50'
                          }`}
                        />
                      )}
                      <span
                        className={`font-body text-[14px] ${
                          f.included
                            ? isPro
                              ? 'text-txt-light'
                              : 'text-txt-dark dark:text-txt-light'
                            : isPro
                            ? 'text-txt-light/30'
                            : 'text-txt-muted/50 dark:text-txt-light/30'
                        }`}
                      >
                        {f.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <MagneticButton
                  variant={isPro ? 'primary' : 'ghost'}
                  fullWidth
                  onClick={() =>
                    document
                      .querySelector('#contact')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className={
                    !isPro ? '!border-primary dark:!border-accent !text-primary dark:!text-accent hover:!bg-primary/5 dark:hover:!bg-accent/5' : ''
                  }
                >
                  Get Started
                </MagneticButton>
              </motion.div>
            )
          })}
        </div>

        {/* Reassurance strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4 md:gap-8 font-body text-[13px] text-txt-muted dark:text-txt-light/60"
        >
          <span className="flex items-center gap-1.5">
            <Shield className="w-4 h-4" />
            No hidden charges
          </span>
          <span className="w-1 h-1 rounded-full bg-txt-muted/30 dark:bg-txt-light/20" />
          <span className="flex items-center gap-1.5">
            <Phone className="w-4 h-4" />
            Call to enquire
          </span>
          <span className="w-1 h-1 rounded-full bg-txt-muted/30 dark:bg-txt-light/20" />
          <span className="flex items-center gap-1.5">
            <MessageCircle className="w-4 h-4" />
            WhatsApp Us
          </span>
        </motion.div>
      </div>
    </section>
  )
}
