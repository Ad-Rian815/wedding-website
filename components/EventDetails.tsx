import SectionHeader from './SectionHeader'

const EVENTS = [
  {
    icon: '💍',
    type: 'Ceremony',
    title: 'The Chapel',
    lines: ['Saturday, June 14, 2025', '3:00 PM — 4:00 PM', '', 'The Grand Vineyard Chapel', '1820 Vineyard Lane', 'Napa Valley, CA 94558'],
    mapUrl: 'https://maps.google.com/?q=Napa+Valley+CA',
  },
  {
    icon: '🥂',
    type: 'Reception',
    title: 'The Terrace',
    lines: ['Saturday, June 14, 2025', '5:00 PM — 11:00 PM', '', 'The Grand Vineyard Terrace', '1820 Vineyard Lane', 'Napa Valley, CA 94558'],
    mapUrl: 'https://maps.google.com/?q=Napa+Valley+CA',
  },
  {
    icon: '✨',
    type: 'Dress Code',
    title: 'Black Tie Optional',
    lines: [
      'Formal attire preferred — floor-length gowns and tuxedos welcome.',
      '',
      'Please avoid white, ivory, or champagne to honor the bride.',
      '',
      'Outdoor ceremony — wedge heels recommended.',
    ],
  },
]

export default function EventDetails() {
  return (
    <section id="details" className="py-24 px-4 bg-warm-white">
      <SectionHeader label="Join Us" title="Event Details" />
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {EVENTS.map(ev => (
          <div key={ev.type} className="bg-white border border-gold/20 p-8 text-center hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(201,169,110,0.1)] transition-all duration-300">
            <span className="text-2xl mb-4 block">{ev.icon}</span>
            <p className="text-[0.65rem] tracking-[0.3em] uppercase text-gold font-medium mb-2">{ev.type}</p>
            <h3 className="font-playfair text-xl mb-4 text-charcoal">{ev.title}</h3>
            <div className="text-sm text-charcoal/55 leading-8 font-light">
              {ev.lines.map((l, i) => <div key={i}>{l || <br />}</div>)}
            </div>
            {ev.mapUrl && (
              <a
                href={ev.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-5 px-4 py-2 border border-gold text-gold text-[0.68rem] tracking-widest uppercase hover:bg-gold hover:text-white transition-colors"
              >
                View Map
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
