import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionBadge from '../components/SectionBadge'
import { Star } from 'lucide-react'

const testimonials = [
  {
    quote:
      "Best gym in Noida Sector 18! The trainers are certified and really motivating. Lost 8kg in 3 months!",
    name: 'Rahul S.',
    duration: 'Member since 6 months',
  },
  {
    quote:
      "Clean facility, AC gym, and the diet plan they gave me was totally free and very helpful.",
    name: 'Priya M.',
    duration: 'Member since 1 year',
  },
  {
    quote:
      "Joined for weight training and now I feel completely transformed. Highly recommend!",
    name: 'Amit K.',
    duration: 'Member since 8 months',
  },
  {
    quote:
      "The ambience is unmatched. It doesn't feel like a regular gym — feels premium. Love the steam room!",
    name: 'Sneha R.',
    duration: 'Member since 4 months',
  },
  {
    quote:
      "Personal training sessions here are top-notch. My trainer really understands my fitness goals.",
    name: 'Vikash P.',
    duration: 'Member since 1 year',
  },
]

export default function Testimonials({ theme }: { theme: 'light' | 'dark' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const [currentIndex, setCurrentIndex] = useState(0)
  const [cardsToShow, setCardsToShow] = useState(3)

  useEffect(() => {
    const updateCards = () => {
      setCardsToShow(window.innerWidth < 768 ? 1 : 3)
    }
    updateCards()
    window.addEventListener('resize', updateCards)
    return () => window.removeEventListener('resize', updateCards)
  }, [])

  // Auto-scroll
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const getVisibleTestimonials = () => {
    const result = []
    for (let i = 0; i < cardsToShow; i++) {
      result.push(testimonials[(currentIndex + i) % testimonials.length])
    }
    return result
  }

  return (
    <section
      data-section-theme={theme}
      className="py-24 md:py-32 bg-surface-warm dark:bg-primary relative overflow-hidden"
      ref={ref}
    >
      {/* Oversized quotation mark */}
      <div className="absolute top-10 left-10 font-display text-[300px] md:text-[400px] text-accent/[0.06] leading-none select-none pointer-events-none">
        "
      </div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 relative z-10">
        {/* Google Rating Strip */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
            type: 'spring',
            stiffness: 300,
          }}
          className="flex items-center justify-center gap-3 mb-10"
        >
          <div className="bg-accent/[0.08] rounded-full px-5 py-2.5 flex items-center gap-2">
            <span className="font-body font-medium text-sm text-txt-dark dark:text-txt-light">
              Google
            </span>
            <span className="font-display font-bold text-lg text-accent">
              4.9
            </span>
            <Star className="w-4 h-4 fill-accent text-accent" />
            <span className="font-body text-xs text-txt-muted dark:text-txt-light/60">
              Based on 100+ reviews
            </span>
          </div>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <SectionBadge text="Member Stories" dark />
          <h2 className="mt-4 font-display font-semibold text-h2-mobile md:text-h2 text-txt-dark dark:text-txt-light">
            Real People. Real{' '}
            <span className="text-accent">Results.</span>
          </h2>
        </motion.div>

        {/* Carousel */}
        <div className="grid md:grid-cols-3 gap-6">
          {getVisibleTestimonials().map((t, i) => (
            <motion.div
              key={`${currentIndex}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: i * 0.08,
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bg-white dark:bg-white/[0.06] backdrop-blur-md border border-[rgba(26,58,42,0.12)] dark:border-white/[0.08] border-l-[3px] border-l-accent rounded-editorial p-8"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 fill-accent text-accent"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="font-body text-[15px] italic text-txt-dark dark:text-txt-light leading-relaxed mb-6">
                "{t.quote}"
              </p>

              {/* Member */}
              <div>
                <p className="font-display font-semibold text-base text-txt-dark dark:text-txt-light">
                  {t.name}
                </p>
                <p className="font-body text-xs text-accent mt-0.5">
                  {t.duration}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dots indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer border-none ${
                i === currentIndex
                  ? 'bg-accent w-6'
                  : 'bg-txt-light/20 hover:bg-txt-light/40'
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
