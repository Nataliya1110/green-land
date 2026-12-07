import { contacts, links, siteUrl, shareImage } from '@/lib/site'

export const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'LodgingBusiness',
  '@id': `${siteUrl}/#lodging`,
  name: 'GREEN LAND',
  description: 'Сімейне шале GREEN LAND у Поляниці біля Буковеля, Українські Карпати. Проживання, ресторан, ретрити та трансфер.',
  url: siteUrl,
  image: `${siteUrl}${shareImage}`,
  telephone: contacts.phones.map((phone) => phone.display),
  email: contacts.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'вул. Росиш, 648-В',
    addressLocality: 'Поляниця',
    postalCode: '78593',
    addressCountry: 'UA',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 48.344518,
    longitude: 24.4319733,
  },
  hasMap: links.maps,
  sameAs: [links.instagram, links.threads, links.tiktok],
}
