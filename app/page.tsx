import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Rooms } from '@/components/rooms'
import { Retreats } from '@/components/retreats'
import { Restaurant } from '@/components/restaurant'
import { GiftCertificates } from '@/components/gift-certificates'
import { Transfer } from '@/components/transfer'
import { Gallery } from '@/components/gallery'
import { Faq } from '@/components/faq'
import { Location } from '@/components/location'
import { NearbyPlaces } from '@/components/nearby-places'
import { TerritoryTour } from '@/components/territory-tour'
import { GuestReviews } from '@/components/guest-reviews'
import { SiteFooter } from '@/components/site-footer'
import { BookingModal } from '@/components/booking-modal'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Rooms />
        <Retreats />
        <Restaurant />
        <GiftCertificates />
        <Transfer />
        <Gallery />
        <Faq />
        <GuestReviews />
        <Location />
        <NearbyPlaces />
        <TerritoryTour />
      </main>
      <SiteFooter />
      <BookingModal />
    </>
  )
}
