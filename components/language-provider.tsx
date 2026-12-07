'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { locales, type Locale, type SiteContent, translations } from '@/lib/i18n'

const STORE_SYMBOL = Symbol.for('greenland.locale.store.v2')

interface LocaleStore {
  locale: Locale
  listeners: Set<() => void>
  initialized: boolean
}

function isValidLocale(value: string | null): value is Locale {
  return value === 'uk' || value === 'en' || value === 'ro' || value === 'md' || value === 'pl'
}

function getStore(): LocaleStore {
  const g = globalThis as typeof globalThis & { [STORE_SYMBOL]?: LocaleStore }
  if (!g[STORE_SYMBOL]) {
    g[STORE_SYMBOL] = {
      locale: 'uk',
      listeners: new Set(),
      initialized: false,
    }
  }
  return g[STORE_SYMBOL]
}

function subscribe(listener: () => void) {
  const store = getStore()
  store.listeners.add(listener)
  return () => {
    store.listeners.delete(listener)
  }
}

function getSnapshot(): Locale {
  return getStore().locale
}

function getServerSnapshot(): Locale {
  return 'uk'
}

function applyDocumentMeta(locale: Locale) {
  if (typeof document === 'undefined') return
  const meta = locales.find((item) => item.code === locale)
  if (meta) {
    document.documentElement.lang = meta.htmlLang
  }
  const content = translations[locale]
  document.title = content.meta.title
  const desc = document.querySelector('meta[name="description"]')
  if (desc) {
    desc.setAttribute('content', content.meta.description)
  }
}

export function setGlobalLocale(next: Locale, navigate = true) {
  const store = getStore()
  if (store.locale !== next) {
    store.locale = next
    store.listeners.forEach((listener) => listener())
  }
  applyDocumentMeta(next)

  if (typeof window !== 'undefined' && navigate) {
    const url = new URL(window.location.href)
    const segments = url.pathname.split('/').filter(Boolean)
    const first = segments[0]
    if (first && isValidLocale(first)) segments.shift()
    const localizedPath = segments.length ? `/${segments.join('/')}` : ''
    url.pathname = next === 'uk'
      ? (localizedPath || '/')
      : `/${next}${localizedPath}`
    url.searchParams.delete('lang')
    window.location.assign(url.toString())
  }
}}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  useEffect(() => {
    const store = getStore()
    if (!store.initialized) {
      store.initialized = true
      let initial: Locale = 'uk'
      try {
        const firstSegment = window.location.pathname.split('/').filter(Boolean)[0]
        if (firstSegment && isValidLocale(firstSegment)) {
          initial = firstSegment
        } else {
          const legacyLocale = new URLSearchParams(window.location.search).get('lang')
          if (isValidLocale(legacyLocale)) {
            setGlobalLocale(legacyLocale)
            return
          }
        }
      } catch {
        // Keep Ukrainian as the default locale if URL parsing fails.
      }
      if (initial !== store.locale) {
        setGlobalLocale(initial, false)
        return
      }
    }
    applyDocumentMeta(locale)
  }, [locale])

  return <>{children}</>
}

export function useLanguage(): {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: SiteContent
} {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  return {
    locale,
    setLocale: setGlobalLocale,
    t: translations[locale],
  }
}
