import type { Metadata } from 'next'
import HomePage from '../page'
import { locales, translations, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import { siteUrl, shareImage } from '@/lib/site'
const languagePaths = { uk: '/', en: '/en', ro: '/ro', 'ro-MD': '/md', pl: '/pl', 'x-default': '/' }

export function generateStaticParams() {
  return locales.filter((locale) => locale.code !== 'uk').map(({ code }) => ({ locale: code }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!locales.some((item) => item.code === locale)) return {}
  const code = locale as Locale
  const content = translations[code]
  return {
    title: content.meta.title,
    description: content.meta.description,
    alternates: {
      canonical: `/${code}`,
      languages: Object.fromEntries(Object.entries(languagePaths).map(([key, path]) => [key, `${siteUrl}${path === '/' ? '' : path}`])),
    },
    openGraph: {
      type: 'website',
      siteName: 'GREEN LAND',
      title: content.meta.title,
      description: content.meta.description,
      url: `${siteUrl}/${code}`,
      locale: code === 'md' ? 'ro_MD' : code === 'uk' ? 'uk_UA' : code === 'ro' ? 'ro_RO' : code === 'pl' ? 'pl_PL' : 'en_GB',
      images: [{ url: shareImage, alt: 'GREEN LAND family chalet in the Ukrainian Carpathians' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: content.meta.title,
      description: content.meta.description,
      images: [shareImage],
    },
  }
}

export default async function LocalizedHomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!locales.some((item) => item.code === locale) || locale === 'uk') notFound()
  return <HomePage />
}
