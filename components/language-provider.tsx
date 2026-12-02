'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { locales, type Locale, type SiteContent, translations } from '@/lib/i18n'

const STORAGE_KEY = 'greenland-locale'
const STORE_SYMBOL = Symbol.for('greenland.locale.store.v1')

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

export function setGlobalLocale(next: Locale) {
  const store = getStore()
  if (store.locale !== next) {
    store.locale = next
    store.listeners.forEach((listener) => listener())
  }
  applyDocumentMeta(next)

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage restrictions inside sandboxed iframes
    }
    try {
      const url = new URL(window.location.href)
      if (next === 'uk') {
        url.searchParams.delete('lang')
      } else {
        url.searchParams.set('lang', next)
      }
      window.history.replaceState(null, '', url.toString())
    } catch {
      // Ignore history errors
    }
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  useEffect(() => {
    const store = getStore()
    if (!store.initialized) {
      store.initialized = true
      let initial: Locale | null = null
      try {
        const params = new URLSearchParams(window.location.search)
        const fromUrl = params.get('lang')
        if (isValidLocale(fromUrl)) {
          initial = fromUrl
        }
      } catch {
        // Ignore URL errors
      }
      if (!initial) {
        try {
          const fromStorage = window.localStorage.getItem(STORAGE_KEY)
          if (isValidLocale(fromStorage)) {
            initial = fromStorage
          }
        } catch {
          // Ignore storage errors
        }
      }
      if (initial && initial !== store.locale) {
        setGlobalLocale(initial)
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
