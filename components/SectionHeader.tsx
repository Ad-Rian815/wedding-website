interface Props {
  label: string
  title: string
  sub?: string
}

export default function SectionHeader({ label, title, sub }: Props) {
  return (
    <div className="text-center mb-12">
      <p className="text-[0.68rem] tracking-[0.3em] uppercase text-gold mb-2">{label}</p>
      <h2 className="font-playfair italic text-charcoal mb-4" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>{title}</h2>
      <div className="flex items-center gap-3 mx-auto max-w-[160px] mb-4">
        <div className="flex-1 h-px bg-gold-light" />
        <div className="w-1.5 h-1.5 rotate-45 bg-gold flex-shrink-0" />
        <div className="flex-1 h-px bg-gold-light" />
      </div>
      {sub && <p className="text-sm text-charcoal/50 leading-relaxed max-w-md mx-auto font-light">{sub}</p>}
    </div>
  )
}
