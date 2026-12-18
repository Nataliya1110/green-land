import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { TerritoryTour } from '@/components/territory-tour'
import { Rooms } from '@/components/rooms'
import { Retreats } from '@/components/retreats'
import { About } from '@/components/about'
import { GuestReviews } from '@/components/guest-reviews'
import { Gallery } from '@/components/gallery'
import { Faq } from '@/components/faq'
import { AdditionalExperiences } from '@/components/additional-experiences'
import { SiteFooter } from '@/components/site-footer'
import { BookingModal } from '@/components/booking-modal'
import { GreenLandAssistant } from '@/components/green-land-assistant'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Rooms />
        <Retreats />
        <About />
        <GuestReviews />
        <Gallery />
        <Faq />
        <AdditionalExperiences />
        <TerritoryTour />
      </main>
      <SiteFooter />
      <BookingModal />
      <GreenLandAssistant />
    </>
  )
}
