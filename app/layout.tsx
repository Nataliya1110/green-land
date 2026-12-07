import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import { LanguageProvider } from '@/components/language-provider'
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
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://green-land.ai.studio'),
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
      <body className="antialiased">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
