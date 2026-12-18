import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import { LanguageProvider } from '@/components/language-provider'
import { siteUrl, shareImage } from '@/lib/site'
import { structuredData } from '@/lib/structured-data'
import { AnalyticsConsent } from '@/components/analytics-consent'
import { AiConcierge } from '@/components/ai-concierge'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
})

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: '/',
    languages: { uk: '/', en: '/en', ro: '/ro', 'ro-MD': '/md', pl: '/pl', 'x-default': '/' },
  },
  openGraph: {
    type: 'website',
    locale: 'uk_UA',
    siteName: 'GREEN LAND',
    title: 'GREEN LAND — сімейне шале у Буковелі',
    description: 'Затишне сімейне шале GREEN LAND у Поляниці біля Буковеля: проживання, ресторан, ретрити та трансфер.',
    url: '/',
    images: [{ url: shareImage, alt: 'GREEN LAND — сімейне шале у Поляниці біля Буковеля' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GREEN LAND — сімейне шале у Буковелі',
    description: 'Затишне сімейне шале GREEN LAND у Поляниці біля Буковеля: проживання, ресторан, ретрити та трансфер.',
    images: [shareImage],
  },
  title: 'GREEN LAND — сімейне шале у Буковелі',
  description:
    'Затишне сімейне шале GREEN LAND у Буковелі: відпочинок серед природи, вид на Карпати, ретрити для йогів і психологів, ресторан та трансфер.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#2f4a36',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="uk" className={`${cormorant.variable} ${manrope.variable}`}>
      <head>
        <link rel="preconnect" href="https://www.youtube-nocookie.com" />
        <link rel="dns-prefetch" href="https://www.youtube-nocookie.com" />
      </head>
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
        <LanguageProvider>
          {children}
          <AiConcierge />
          <AnalyticsConsent />
        </LanguageProvider>
      </body>
    </html>
  )
}
