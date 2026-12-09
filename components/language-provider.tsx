'use client'

import { createContext, useCallback, useContext, useEffect, useMemo } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { locales, type Locale, type SiteContent, translations } from '@/lib/i18n'

const LocaleContext = createContext<{
  locale: Locale
  setLocale: (locale: Locale) => void
  t: SiteContent
} | null>(null)

function isValidLocale(value: string | null): value is Locale {
  return value === 'uk' || value === 'en' || value === 'ro' || value === 'md' || value === 'pl'
}

function localeFromPathname(pathname: string | null): Locale {
  const firstSegment = pathname?.split('/').filter(Boolean)[0] ?? null
  return isValidLocale(firstSegment) ? firstSegment : 'uk'
}

function localizedPath(pathname: string, next: Locale): string {
  const segments = pathname.split('/').filter(Boolean)
  if (segments[0] && isValidLocale(segments[0])) segments.shift()
  const unlocalizedPath = segments.length ? `/${segments.join('/')}` : '/'
  if (next === 'uk') return unlocalizedPath
  return `/${next}${unlocalizedPath === '/' ? '' : unlocalizedPath}`
}

function applyDocumentMeta(locale: Locale) {
  if (typeof document === 'undefined') return
  const meta = locales.find((item) => item.code === locale)
  if (meta) document.documentElement.lang = meta.htmlLang

  const content = translations[locale]
  document.title = content.meta.title
  const description = document.querySelector('meta[name="description"]')
  if (description) description.setAttribute('content', content.meta.description)
}

export function LanguageProvider({ children, initialLocale = 'uk' }: { children: React.ReactNode; initialLocale?: Locale }) {
  const pathname = usePathname()
  const router = useRouter()
  const pathLocale = pathname ? localeFromPathname(pathname) : initialLocale
  const locale = pathLocale === 'uk' && initialLocale !== 'uk' ? initialLocale : pathLocale

  useEffect(() => {
    applyDocumentMeta(locale)
  }, [locale])

  useEffect(() => {
    // Migrate legacy links such as /?lang=en to the canonical locale URL.
    const legacyLocale = new URLSearchParams(window.location.search).get('lang')
    if (!legacyLocale || !isValidLocale(legacyLocale)) return
    const url = new URL(window.location.href)
    url.pathname = localizedPath(pathname || '/', legacyLocale)
    url.searchParams.delete('lang')
    router.replace(`${url.pathname}${url.search}${url.hash}`)
  }, [pathname, router])

  const setLocale = useCallback((next: Locale) => {
    if (next === locale) return
    const url = new URL(window.location.href)
    url.pathname = localizedPath(pathname || '/', next)
    url.searchParams.delete('lang')
    router.push(`${url.pathname}${url.search}${url.hash}`)
  }, [locale, pathname, router])

  const value = useMemo(() => ({
    locale,
    setLocale,
    t: translations[locale],
  }), [locale, setLocale])

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLanguage(): {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: SiteContent
} {
  const context = useContext(LocaleContext)
  if (!context) throw new Error('useLanguage must be used within LanguageProvider')
  return context
}
