import Navbar       from '@/components/Navbar'
import Hero         from '@/components/Hero'
import OurStory     from '@/components/OurStory'
import EventDetails from '@/components/EventDetails'
import Countdown    from '@/components/Countdown'
import Gallery      from '@/components/Gallery'
import RSVPSection  from '@/components/RSVPSection'
import WeddingParty from '@/components/WeddingParty'
import FAQ          from '@/components/FAQ'
import Footer       from '@/components/Footer'
import StickyRSVP   from '@/components/StickyRSVP'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <OurStory />
        <EventDetails />
        <Countdown />
        <Gallery />
        <RSVPSection />
        <WeddingParty />
        <FAQ />
      </main>
      <Footer />
      <StickyRSVP />
    </>
  )
}
