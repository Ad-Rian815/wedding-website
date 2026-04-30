'use client'
import { useEffect, useRef } from 'react'
import SectionHeader from './SectionHeader'

const STORY = [
  { year: 'Summer 2019', event: 'We First Met', text: "A mutual friend's rooftop gathering in San Francisco. Sarah was reading by the railing; Michael was pretending not to notice. Eventually, he asked about her book. She let him talk about it for twenty minutes before admitting she hadn't started it yet.", side: 'left' },
  { year: 'October 2019', event: 'Our First Date', text: "A tiny Italian restaurant in the Mission District. They talked for four hours and completely forgot to order dessert — then ordered two anyway. They've been inseparable since.", side: 'right' },
  { year: 'March 2024', event: 'The Proposal', text: "On a weekend trip to the coast, during a sunset walk Michael had been planning for months, he got down on one knee at the edge of the Pacific. Sarah said yes before he finished the sentence.", side: 'left' },
  { year: 'June 2025', event: 'Forever Begins', text: "We can't wait to celebrate this next chapter surrounded by everyone we love. Thank you for being a part of our story.", side: 'right' },
]

export default function OurStory() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.12 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="story" className="py-24 px-4 bg-ivory">
      <SectionHeader label="How It Began" title="Our Story" />

      <div ref={ref} className="max-w-3xl mx-auto relative">
        {/* Vertical line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gold-light hidden md:block" />

        {STORY.map((item, i) => (
          <div
            key={i}
            className={`fade-up relative flex items-start gap-8 mb-16 ${item.side === 'right' ? 'md:flex-row-reverse' : ''}`}
          >
            {/* Card */}
            <div className={`flex-1 bg-white border border-gold/15 p-6 md:p-8 hover:shadow-[0_8px_40px_rgba(201,169,110,0.1)] transition-shadow ${item.side === 'right' ? 'md:text-right' : ''}`}>
              <p className="text-[0.7rem] tracking-[0.15em] uppercase text-gold font-semibold mb-1">{item.year}</p>
              <h3 className="font-playfair text-xl text-charcoal mb-3">{item.event}</h3>
              <p className="text-sm text-charcoal/55 leading-relaxed font-light">{item.text}</p>
            </div>

            {/* Dot */}
            <div className="hidden md:flex flex-shrink-0 w-4 h-4 rounded-full bg-gold border-4 border-white ring-2 ring-gold-light mt-8 relative z-10" />

            {/* Spacer */}
            <div className="flex-1 hidden md:block" />
          </div>
        ))}
      </div>
    </section>
  )
}
