import { SitePageShell } from './site-page-shell'
import { Restaurant } from './restaurant'
import { Retreats } from './retreats'
import { GiftCertificates } from './gift-certificates'
import { Transfer } from './transfer'
import { Location } from './location'
import { NearbyPlaces } from './nearby-places'
import { TerritoryTour } from './territory-tour'

export function RestaurantPage() {
  return <SitePageShell><Restaurant /></SitePageShell>
}

export function RetreatsPage() {
  return <SitePageShell><Retreats /></SitePageShell>
}

export function GiftCertificatesPage() {
  return <SitePageShell><GiftCertificates /></SitePageShell>
}

export function GuidePage() {
  return (
    <SitePageShell>
      <Location />
      <Transfer />
      <NearbyPlaces />
      <TerritoryTour />
    </SitePageShell>
  )
}
