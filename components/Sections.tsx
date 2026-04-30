'use client'
import SectionHeader from './SectionHeader'
import { useState } from 'react'

/* ── GALLERY ── */
const PLACEHOLDERS = [
  { span: 'row-span-2', label: 'S & M', style: { fontSize: '2rem' } },
  { span: '',           label: '2019',  style: { fontSize: '1.2rem' } },
  { span: '',           label: 'Engaged', style: { fontSize: '1.2rem' } },
  { span: 'col-span-2',label: 'Forever', style: { fontSize: '1rem' } },
  { span: '',           label: 'Love',   style: { fontSize: '1rem' } },
]

export function Gallery() {
  return (
    <section id="gallery" className="py-24 px-4 bg-ivory">
      <SectionHeader label="Moments" title="Our Gallery" />
      <div className="max-w-4xl mx-auto grid grid-cols-3 gap-2" style={{ gridTemplateRows: 'auto' }}>
        {PLACEHOLDERS.map((p, i) => (
          <div
            key={i}
            className={`${p.span} bg-cream border border-gold/10 flex items-center justify-center cursor-pointer group relative overflow-hidden`}
            style={{ minHeight: i === 0 ? 380 : 180 }}
          >
            <span className="font-vibes text-gold/40 group-hover:text-gold/70 transition-colors" style={p.style}>{p.label}</span>
            <div className="absolute inset-0 bg-dark-brown/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white text-2xl">⊕</span>
            </div>
          </div>
        ))}
      </div>
      <p className="text-center text-xs text-charcoal/35 mt-6 tracking-widest uppercase">Replace placeholders with your actual photos in /public/images/</p>
    </section>
  )
}

/* ── WEDDING PARTY ── */
const PARTY = [
  { role: 'Maid of Honor', name: 'Emma Clarke',   initial: 'E' },
  { role: 'Best Man',      name: 'Oliver Reed',   initial: 'O' },
  { role: 'Bridesmaid',    name: 'Amelia Chen',   initial: 'A' },
  { role: 'Groomsman',     name: 'James Park',    initial: 'J' },
  { role: 'Bridesmaid',    name: 'Lily Patel',    initial: 'L' },
  { role: 'Groomsman',     name: 'Daniel Kim',    initial: 'D' },
]

export function WeddingParty() {
  return (
    <section id="party" className="py-24 px-4 bg-ivory">
      <SectionHeader label="The Dream Team" title="Wedding Party" />
      <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {PARTY.map(p => (
          <div key={p.name} className="text-center">
            <div
              className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center border-2 border-gold-light font-vibes text-2xl text-gold"
              style={{ background: 'linear-gradient(135deg,#F2EDE6,#D4DFC8)' }}
            >
              {p.initial}
            </div>
            <p className="text-[0.6rem] tracking-[0.2em] uppercase text-gold mb-1">{p.role}</p>
            <p className="font-playfair text-sm text-charcoal">{p.name}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ── FAQ ── */
const FAQS = [
  { q: 'Is there parking available?',  a: 'Yes — complimentary valet parking is available from 2:30 PM. Shuttle service will also run from the Napa Grand Hotel every 30 minutes.' },
  { q: 'Can I bring a plus one?',       a: 'Plus ones are by invitation only. Your invitation clearly states the number of guests included. Please reach out if you have questions.' },
  { q: 'Are children welcome?',         a: 'We love your little ones, but our wedding is an adult-only affair (18+). We hope this gives you a wonderful excuse for a date night!' },
  { q: 'What is the dress code?',       a: 'Black tie optional. Floor-length gowns and tuxedos are most welcome. The ceremony is on a lawn — wedge heels are recommended. Please avoid white, ivory, and champagne.' },
  { q: 'Where should I stay?',          a: 'We have a room block at the Napa Grand Hotel. Use code SARAHANDMICHAEL2025 for 20% off. Shuttle service runs between the hotel and venue.' },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section id="faq" className="py-24 px-4 bg-warm-white">
      <SectionHeader label="Questions" title="FAQ" />
      <div className="max-w-2xl mx-auto">
        {FAQS.map((f, i) => (
          <div key={i} className="border-b border-gold/20">
            <button
              className="w-full flex justify-between items-center py-5 text-left font-playfair text-base hover:text-gold transition-colors"
              onClick={() => setOpen(open === i ? null : i)}
            >
              {f.q}
              <span className={`w-6 h-6 border border-gold-light rounded-full flex items-center justify-center text-gold text-xs flex-shrink-0 ml-4 transition-transform ${open === i ? 'rotate-45' : ''}`}>+</span>
            </button>
            <div className={`overflow-hidden transition-all duration-400 ${open === i ? 'max-h-48 pb-5' : 'max-h-0'}`}>
              <p className="text-sm text-charcoal/55 leading-relaxed font-light">{f.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ── FOOTER ── */
export function Footer() {
  return (
    <footer className="py-16 px-4 text-center" style={{ background: 'linear-gradient(160deg,#2B1F15,#1A1510)' }}>
      <p className="font-vibes text-6xl text-gold mb-3" style={{ textShadow: '0 4px 20px rgba(201,169,110,0.3)' }}>Sarah &amp; Michael</p>
      <p className="text-[0.72rem] tracking-[0.25em] uppercase mb-3" style={{ color: 'rgba(253,251,248,0.4)' }}>June 14, 2025 · Napa Valley, California</p>
      <p className="font-playfair italic text-gold-light mb-6">#ForeverFitzpatrick2025</p>
      <div className="flex justify-center gap-3 mb-8">
        {['IG','FB','WA'].map(s => (
          <a key={s} href="#" className="w-9 h-9 border border-gold/30 rounded-full flex items-center justify-center text-gold-light text-xs hover:bg-gold hover:border-gold hover:text-white transition-all">
            {s}
          </a>
        ))}
      </div>
      <p className="text-[0.65rem] tracking-widest" style={{ color: 'rgba(253,251,248,0.2)' }}>© 2025 Sarah &amp; Michael Fitzpatrick · Made with love</p>
    </footer>
  )
}

/* ── STICKY RSVP ── */
export function StickyRSVP() {
  return (
    <div className="fixed bottom-6 right-6 z-50 md:hidden">
      <a
        href="#rsvp"
        className="flex items-center gap-2 px-5 py-3 bg-gold text-white text-[0.7rem] tracking-[0.15em] uppercase shadow-[0_8px_32px_rgba(201,169,110,0.45)] hover:-translate-y-0.5 transition-transform"
      >
        RSVP Now ♡
      </a>
    </div>
  )
}
