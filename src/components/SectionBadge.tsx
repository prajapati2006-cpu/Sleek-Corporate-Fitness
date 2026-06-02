interface SectionBadgeProps {
  text: string
  dark?: boolean
}

export default function SectionBadge({ text, dark = false }: SectionBadgeProps) {
  return (
    <span
      className={`section-badge inline-flex items-center font-body font-medium text-[10px] uppercase tracking-badge ${
        dark ? 'text-accent' : 'text-accent'
      }`}
    >
      {text}
    </span>
  )
}
