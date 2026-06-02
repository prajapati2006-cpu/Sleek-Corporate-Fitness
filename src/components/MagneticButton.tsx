import { useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'

interface MagneticButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'ghost'
  onClick?: () => void
  href?: string
  className?: string
  fullWidth?: boolean
}

export default function MagneticButton({
  children,
  variant = 'primary',
  onClick,
  href,
  className = '',
  fullWidth = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isTouch] = useState(() =>
    typeof window !== 'undefined' && 'ontouchstart' in window
  )

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (isTouch || !ref.current) return
      const rect = ref.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const deltaX = (e.clientX - centerX) * 0.25
      const deltaY = (e.clientY - centerY) * 0.25
      setPosition({
        x: Math.max(-12, Math.min(12, deltaX)),
        y: Math.max(-12, Math.min(12, deltaY)),
      })
    },
    [isTouch]
  )

  const handleMouseLeave = useCallback(() => {
    setPosition({ x: 0, y: 0 })
  }, [])

  const baseStyles =
    variant === 'primary'
      ? 'bg-accent text-[#1A3A2A] font-body font-medium text-sm uppercase tracking-[0.12em] px-10 py-[18px] hover:shadow-[0_4px_20px_rgba(201,168,76,0.3)] hover:brightness-110'
      : 'bg-transparent border-[1.5px] border-accent text-accent font-body font-medium text-sm uppercase tracking-[0.12em] px-10 py-[18px] hover:bg-accent/[0.13]'

  const content = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 350, damping: 15 }}
      className={`inline-block ${fullWidth ? 'w-full' : ''}`}
    >
      <button
        onClick={onClick}
        className={`${baseStyles} transition-all duration-300 cursor-pointer select-none ${
          fullWidth ? 'w-full' : ''
        } ${className}`}
      >
        {children}
      </button>
    </motion.div>
  )

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={fullWidth ? 'w-full block' : 'inline-block'}>
        {content}
      </a>
    )
  }

  return content
}
