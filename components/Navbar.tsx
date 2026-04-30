'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

const links = [
  { href: '#story',   label: 'Our Story' },
  { href: '#details', label: 'Details' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#party',   label: 'Wedding Party' },
  { href: '#faq',     label: 'FAQ' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between transition-all duration-300 ${
        scrolled ? 'bg-ivory/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
      style={{ borderBottom: scrolled ? '1px solid rgba(201,169,110,0.15)' : 'none' }}
    >
      {/* Logo */}
      <Link href="/" className="font-vibes text-2xl text-gold tracking-wide">S &amp; M</Link>

      {/* Desktop links */}
      <ul className="hidden md:flex gap-8 list-none">
        {links.map(l => (
          <li key={l.href}>
            <a href={l.href} className="text-xs tracking-widest uppercase text-charcoal/60 hover:text-gold transition-colors">
              {l.label}
            </a>
          </li>
        ))}
        <li>
          <a href="#rsvp" className="text-xs tracking-widest uppercase bg-gold text-white px-5 py-2 hover:bg-[#B8935A] transition-colors">
            RSVP
          </a>
        </li>
      </ul>

      {/* Mobile hamburger */}
      <button className="md:hidden flex flex-col gap-1.5 p-1" onClick={() => setOpen(!open)}>
        <span className={`w-5 h-px bg-charcoal transition-transform origin-center ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
        <span className={`w-5 h-px bg-charcoal transition-opacity ${open ? 'opacity-0' : ''}`} />
        <span className={`w-5 h-px bg-charcoal transition-transform origin-center ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
      </button>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-ivory border-b border-gold-light py-4 md:hidden"
        >
          {[...links, { href: '#rsvp', label: 'RSVP' }].map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-6 py-3 text-xs tracking-widest uppercase text-charcoal/70 hover:text-gold"
            >
              {l.label}
            </a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  )
}
