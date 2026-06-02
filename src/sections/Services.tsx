import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionBadge from '../components/SectionBadge'
import {
  Dumbbell,
  Heart,
  UserCheck,
  Flower2,
  Lock,
  Car,
  Apple,
  Waves,
} from 'lucide-react'

const services = [
  {
    name: 'Weight Training',
    desc: 'Premium free weights & machines',
    icon: Dumbbell,
    img: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&q=75',
  },
  {
    name: 'Cardio Zone',
    desc: 'Treadmills, bikes & ellipticals',
    icon: Heart,
    img: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=400&q=75',
  },
  {
    name: 'Personal Training',
    desc: 'One-on-one expert coaching',
    icon: UserCheck,
    img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=75',
  },
  {
    name: 'Yoga',
    desc: 'Mindful movement & flexibility',
    icon: Flower2,
    img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=75',
  },
  {
    name: 'Locker Room',
    desc: 'Secure & spacious facilities',
    icon: Lock,
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&q=75',
  },
  {
    name: 'Free Parking',
    desc: 'Complimentary covered parking',
    icon: Car,
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&q=75',
  },
  {
    name: 'Diet Counseling',
    desc: 'Free personalized nutrition plans',
    icon: Apple,
    img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=75',
  },
  {
    name: 'Steam Room',
    desc: 'Post-workout relaxation & recovery',
    icon: Waves,
    img: 'https://images.unsplash.com/photo-1540555700478-4be289fbec6c?w=400&q=75',
  },
]

export default function Services({ theme }: { theme: 'light' | 'dark' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  // Horizontal wheel scroll
  const handleWheel = (e: React.WheelEvent) => {
    if (scrollContainerRef.current) {
      e.preventDefault()
      scrollContainerRef.current.scrollLeft += e.deltaY
    }
  }

  return (
    <section
      id="services"
      data-section-theme={theme}
      className="py-24 md:py-32 bg-surface-light dark:bg-surface-dark"
      ref={ref}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Intro row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div>
            <SectionBadge text="What We Offer" />
            <h2 className="mt-4 font-display font-semibold text-h2-mobile md:text-h2 text-txt-dark dark:text-txt-light">
              Every Tool. Every{' '}
              <span className="text-accent">Edge.</span>
            </h2>
          </div>
          <p className="font-body text-base text-txt-muted dark:text-txt-light/70 max-w-sm leading-relaxed">
            From elite weight training to mindful recovery, every inch of our
            facility is designed for your transformation.
          </p>
        </motion.div>
      </div>

      {/* Horizontal Scroll Container — Desktop */}
      <div className="hidden md:block">
        <div
          ref={scrollContainerRef}
          onWheel={handleWheel}
          className="flex gap-7 pl-10 lg:pl-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))] pr-10 overflow-x-auto gold-scrollbar pb-4 cursor-grab active:cursor-grabbing"
          style={{ scrollBehavior: 'smooth' }}
        >
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} inView={isInView} />
          ))}
        </div>
      </div>

      {/* Mobile: 2-column grid */}
      <div className="md:hidden grid grid-cols-2 gap-4 px-6">
        {services.map((service, i) => (
          <ServiceCard key={i} service={service} index={i} inView={isInView} mobile />
        ))}
      </div>
    </section>
  )
}

function ServiceCard({
  service,
  index,
  inView,
  mobile = false,
}: {
  service: (typeof services)[number]
  index: number
  inView: boolean
  mobile?: boolean
}) {
  const Icon = service.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: index * 0.08,
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`card-gold-border bg-white dark:bg-white/[0.04] border border-[rgba(26,58,42,0.12)] dark:border-white/[0.08] rounded-editorial flex-shrink-0 overflow-hidden group transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(26,58,42,0.12)] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] ${
        mobile ? 'w-full' : 'w-[280px] h-[360px]'
      }`}
    >
      {/* Image */}
      <div className={`overflow-hidden ${mobile ? 'h-32' : 'h-[60%]'}`}>
        <img
          src={service.img}
          alt={service.name}
          className="w-full h-full object-cover transition-all duration-500 group-hover:brightness-110 group-hover:scale-[1.03]"
          loading="lazy"
        />
        {/* REPLACE_WITH_CLIENT_PHOTO */}
      </div>

      {/* Info */}
      <div className="p-5 border-t-2 border-accent">
        <div className="flex items-center gap-2 mb-2">
          <Icon className="w-5 h-5 text-accent" />
          <h3 className="font-display font-semibold text-lg text-txt-dark dark:text-txt-light">
            {service.name}
          </h3>
        </div>
        <p className="font-body text-[13px] text-txt-muted dark:text-txt-light/70 leading-relaxed">
          {service.desc}
        </p>
      </div>
    </motion.div>
  )
}
