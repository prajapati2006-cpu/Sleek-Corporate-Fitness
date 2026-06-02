import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: 2018, label: 'Years of Excellence', prefix: 'Since ', suffix: '' },
  { value: 500, label: 'Happy Members', prefix: '', suffix: '+' },
  { value: 10, label: 'Certified Trainers', prefix: '', suffix: '+' },
  { value: 8, label: 'Services Offered', prefix: '', suffix: '' },
]

function useCountUp(target: number, inView: boolean, duration = 2200) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start = 0
    const startTime = performance.now()

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease-out cubic
      start = Math.round(target * eased)
      setCount(start)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [inView, target, duration])

  return count
}

function StatItem({
  stat,
  index,
  inView,
}: {
  stat: (typeof stats)[number]
  index: number
  inView: boolean
}) {
  const count = useCountUp(stat.value, inView)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: index * 0.12,
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`flex flex-col items-center text-center py-8 px-4 ${
        index < stats.length - 1
          ? 'md:border-r border-primary/12 dark:border-accent/25'
          : ''
      }`}
    >
      <span className="font-display font-bold text-5xl md:text-[72px] text-accent leading-none">
        {stat.prefix}
        {count}
        {stat.suffix}
      </span>
      <span className="mt-3 font-body text-[13px] text-txt-dark/70 dark:text-txt-light/70">
        {stat.label}
      </span>
    </motion.div>
  )
}

export default function Stats({ theme }: { theme: 'light' | 'dark' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section
      data-section-theme={theme}
      className="py-20 md:py-28 diagonal-lines bg-surface-warm dark:bg-primary relative"
      ref={ref}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <StatItem key={i} stat={stat} index={i} inView={isInView} />
          ))}
        </div>
      </div>
    </section>
  )
}
