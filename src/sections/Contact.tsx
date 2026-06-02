import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionBadge from '../components/SectionBadge'
import MagneticButton from '../components/MagneticButton'
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Instagram,
  CheckCircle,
} from 'lucide-react'

const contactItems = [
  {
    icon: Phone,
    label: 'Phone',
    value: '9876543210',
    href: 'tel:9876543210',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+91 98765 43210',
    href: 'https://wa.me/919876543210',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'gym@email.com',
    href: 'mailto:gym@email.com',
  },
  {
    icon: MapPin,
    label: 'Address',
    value: 'Plot 12, Sector 18, Noida, UP 201301',
    href: 'https://maps.google.com/?q=Plot+12+Sector+18+Noida+UP+201301',
  },
  {
    icon: Instagram,
    label: 'Instagram',
    value: '@gymhandle',
    href: 'https://instagram.com/gymhandle',
  },
]

const serviceOptions = [
  'Weight Training',
  'Cardio Zone',
  'Personal Training',
  'Yoga',
  'Diet Counseling',
  'Steam Room',
  'General Inquiry',
]

export default function Contact({ theme }: { theme: 'light' | 'dark' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    interest: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, boolean>>({})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: Record<string, boolean> = {}

    if (!formState.name.trim()) newErrors.name = true
    if (!formState.phone.trim() || formState.phone.length < 10)
      newErrors.phone = true

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setTimeout(() => setErrors({}), 600)
      return
    }

    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormState({ name: '', phone: '', interest: '', message: '' })
    }, 4000)
  }

  return (
    <section
      id="contact"
      data-section-theme={theme}
      className="relative overflow-hidden bg-surface-warm"
      ref={ref}
    >
      <div className="flex flex-col lg:flex-row min-h-[600px]">
        {/* LEFT — Contact Details (Green panel) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="w-full lg:w-1/2 p-10 md:p-[60px_48px] flex flex-col justify-center bg-primary"
        >
          <SectionBadge text="Get In Touch" dark />
          <h2 className="mt-4 font-display font-semibold text-h2-mobile md:text-h2 text-txt-light mb-10">
            Start Your Journey{' '}
            <span className="text-accent">Today</span>
          </h2>

          <div className="space-y-0">
            {contactItems.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.a
                  key={i}
                  href={item.href}
                  target={
                    item.href.startsWith('http') ? '_blank' : undefined
                  }
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 16 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    delay: 0.2 + i * 0.08,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-start gap-4 py-5 px-4 -mx-4 rounded-sm border-b border-dashed border-[rgba(201,168,76,0.2)] last:border-b-0 hover:bg-accent/[0.06] transition-colors duration-200 group no-underline"
                >
                  <Icon className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-body font-medium text-[11px] uppercase tracking-badge text-accent mb-1">
                      {item.label}
                    </p>
                    <p className="font-body text-[15px] text-txt-light group-hover:text-accent transition-colors">
                      {item.value}
                    </p>
                  </div>
                </motion.a>
              )
            })}
          </div>
        </motion.div>

        {/* RIGHT — Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="w-full lg:w-1/2 bg-white dark:bg-surface-dark p-10 md:p-[60px_48px] flex items-center"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full text-center py-12"
            >
              <CheckCircle className="w-16 h-16 text-primary dark:text-accent mx-auto mb-4" />
              <h3 className="font-display font-semibold text-2xl text-primary dark:text-accent mb-2">
                Thank You!
              </h3>
              <p className="font-body text-base text-txt-muted">
                We'll call you within 24 hours! 💪
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="w-full space-y-8">
              <h3 className="font-display font-semibold text-2xl text-txt-dark mb-2">
                Send Us a Message
              </h3>
              <p className="font-body text-sm text-txt-muted mb-8">
                Fill in your details and we'll get back to you within 24 hours.
              </p>

              {/* Full Name */}
              <div className="floating-label-group">
                <input
                  type="text"
                  id="contact-name"
                  placeholder=" "
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  className={errors.name ? 'field-shake !border-b-red-500' : ''}
                />
                <label htmlFor="contact-name">Full Name</label>
              </div>

              {/* Phone */}
              <div className="floating-label-group">
                <input
                  type="tel"
                  id="contact-phone"
                  placeholder=" "
                  value={formState.phone}
                  onChange={(e) =>
                    setFormState({ ...formState, phone: e.target.value })
                  }
                  className={
                    errors.phone ? 'field-shake !border-b-red-500' : ''
                  }
                />
                <label htmlFor="contact-phone">Phone Number</label>
              </div>

              {/* Interest dropdown */}
              <div className="floating-label-group">
                <select
                  id="contact-interest"
                  value={formState.interest}
                  onChange={(e) =>
                    setFormState({ ...formState, interest: e.target.value })
                  }
                  className="cursor-pointer"
                >
                  <option value="">Select...</option>
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <label htmlFor="contact-interest">I'm interested in...</label>
              </div>

              {/* Message */}
              <div className="floating-label-group">
                <textarea
                  id="contact-message"
                  placeholder=" "
                  rows={3}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                />
                <label htmlFor="contact-message">Message</label>
              </div>

              {/* Submit */}
              <MagneticButton variant="primary" fullWidth>
                Send Message →
              </MagneticButton>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
