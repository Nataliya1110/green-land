import type { Metadata } from 'next'
import NearbyRoutesPage from '../../routes/page'
import { locales, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import { siteUrl, shareImage } from '@/lib/site'
const languagePaths = { uk: '/routes', en: '/en/routes', ro: '/ro/routes', 'ro-MD': '/md/routes', pl: '/pl/routes', 'x-default': '/routes' }
const routeMeta: Record<Locale, { title: string; description: string }> = {
  uk: { title: 'Маршрути та цікаві місця поблизу Шале Green Land', description: 'Ідеї для відпочинку, прогулянок і подорожей поблизу шале GREEN LAND у Поляниці та Буковелі.' },
  en: { title: 'Routes and places to visit near Green Land Chalet', description: 'Ideas for day trips, walks and adventures near GREEN LAND Chalet in Polyanytsya and Bukovel, Ukrainian Carpathians.' },
  ro: { title: 'Trasee și locuri de vizitat lângă Green Land Chalet', description: 'Idei de excursii, plimbări și aventuri lângă GREEN LAND Chalet, în Polianytsia și Bukovel, Carpații ucraineni.' },
  md: { title: 'Trasee și locuri de vizitat lângă Green Land Chalet', description: 'Idei de excursii, plimbări și aventuri lângă GREEN LAND Chalet, în Polianytsia și Bukovel, Carpații ucraineni.' },
  pl: { title: 'Trasy i ciekawe miejsca w pobliżu Green Land Chalet', description: 'Pomysły na wycieczki, spacery i przygody w pobliżu GREEN LAND Chalet w Polanicy i Bukowelu, w ukraińskich Karpatach.' },
}

export function generateStaticParams() {
  return locales.filter((locale) => locale.code !== 'uk').map(({ code }) => ({ locale: code }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!locales.some((item) => item.code === locale)) return {}
  const code = locale as Locale
  const meta = routeMeta[code]
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${code}/routes`,
      languages: Object.fromEntries(Object.entries(languagePaths).map(([key, path]) => [key, `${siteUrl}${path}`])),
    },
    openGraph: { type: 'website', siteName: 'GREEN LAND', title: meta.title, description: meta.description, url: `${siteUrl}/${code}/routes`, images: [{ url: shareImage, alt: 'GREEN LAND chalet and the Carpathian mountains' }] },
    twitter: { card: 'summary_large_image', title: meta.title, description: meta.description, images: [shareImage] },
  }
}

export default async function LocalizedRoutesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!locales.some((item) => item.code === locale) || locale === 'uk') notFound()
  return <NearbyRoutesPage locale={locale as Locale} />
}
