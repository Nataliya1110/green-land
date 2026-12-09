import { notFound } from 'next/navigation'
import { LanguageProvider } from '@/components/language-provider'
import { locales, type Locale } from '@/lib/i18n'

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!locales.some((item) => item.code === locale) || locale === 'uk') notFound()

  return <LanguageProvider initialLocale={locale as Locale}>{children}</LanguageProvider>
}
