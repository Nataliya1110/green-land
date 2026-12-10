import type { SiteContent } from './i18n'

export const siteUrl = 'https://green-land-gamma.vercel.app'
export const shareImage = '/media/hero-bukovel.png'

export const links = {
  instagram: 'https://www.instagram.com/green_land_bukovel',
  instagramDirect: 'https://ig.me/m/green_land_bukovel',
  telegram: 'https://t.me/green_land_bukovel',
  threads: 'https://www.threads.com/@green_land_bukovel',
  tiktok: 'https://www.tiktok.com/@green.land.bukovel',
  maps: 'https://maps.app.goo.gl/b4MdAnCAY1bemGDD6',
  mapEmbed: 'https://www.google.com/maps?q=48.344518,24.4319733&z=15&hl=uk&output=embed',
}

export const contacts = {
  address: 'Україна, Поляниця, вул. Росиш, 648-В, 78593',
  phones: [
    { operator: 'Kyivstar', display: '+380 67 219 17 17', href: 'tel:+380672191717' },
    { operator: 'Vodafone', display: '+380 50 248 71 27', href: 'tel:+380502487127' },
  ],
  email: 'greenland.bukovel@gmail.com',
}

export const nav: { href: string; key: keyof SiteContent['nav'] }[] = [
  { href: '#about', key: 'about' },
  { href: '#rooms', key: 'rooms' },
  { href: '/retreats', key: 'retreats' },
  { href: '/restaurant', key: 'restaurant' },
  { href: '/gift-certificates', key: 'giftCertificates' },
  { href: '/guide#transfer', key: 'transfer' },
  { href: '#gallery', key: 'gallery' },
  { href: '#faq', key: 'faq' },
  { href: '/guide#location', key: 'location' },
  { href: '/#contacts', key: 'contacts' },
  { href: '/routes', key: 'routes' },
]
