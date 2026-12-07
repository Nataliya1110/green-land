'use client'

import { useEffect, useState } from 'react'
import { useLanguage } from './language-provider'
import { ANALYTICS_CONSENT_KEY } from '@/lib/analytics'

const GTM_ID = 'GTM-K95S4TJP'
const GA_ID = 'G-GQCDTNFWR5'

const copy = {
  uk: { title: 'Налаштування cookies', body: 'Ми використовуємо аналітичні cookies, щоб розуміти, як працює сайт і покращувати його. Аналітика вмикається лише після вашої згоди.', accept: 'Прийняти', reject: 'Відхилити', settings: 'Налаштування cookies' },
  en: { title: 'Cookie settings', body: 'We use analytics cookies to understand how the website is used and improve it. Analytics is enabled only with your consent.', accept: 'Accept', reject: 'Reject', settings: 'Cookie settings' },
  ro: { title: 'Setări cookie', body: 'Folosim cookie-uri de analiză pentru a înțelege utilizarea site-ului și pentru a-l îmbunătăți. Analiza se activează numai cu acordul dvs.', accept: 'Accept', reject: 'Refuz', settings: 'Setări cookie' },
  md: { title: 'Setări cookie', body: 'Folosim cookie-uri de analiză pentru a înțelege utilizarea site-ului și pentru a-l îmbunătăți. Analiza se activează numai cu acordul dvs.', accept: 'Accept', reject: 'Refuz', settings: 'Setări cookie' },
  pl: { title: 'Ustawienia plików cookie', body: 'Używamy plików cookie analitycznych, aby rozumieć sposób korzystania ze strony i ją ulepszać. Analityka jest uruchamiana wyłącznie za Twoją zgodą.', accept: 'Akceptuję', reject: 'Odrzuć', settings: 'Ustawienia cookies' },
} as const

function enableAnalytics() {
  if (document.getElementById('greenland-gtag')) return
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args)
  }
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  window.gtag('consent', 'update', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  window.gtag('js', new Date())
  window.gtag('config', GA_ID, { send_page_view: false })

  const ga = document.createElement('script')
  ga.id = 'greenland-gtag'
  ga.async = true
  ga.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(ga)

  window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' })
  const gtm = document.createElement('script')
  gtm.id = 'greenland-gtm'
  gtm.async = true
  gtm.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
  document.head.appendChild(gtm)
}

export function AnalyticsConsent() {
  const { locale } = useLanguage()
  const text = copy[locale]
  const [choice, setChoice] = useState<'granted' | 'denied' | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const saved = window.localStorage.getItem(ANALYTICS_CONSENT_KEY)
    if (saved === 'granted' || saved === 'denied') {
      setChoice(saved)
      if (saved === 'granted') enableAnalytics()
    } else {
      setOpen(true)
    }
  }, [])

  useEffect(() => {
    if (choice !== 'granted') return
    window.gtag?.('event', 'page_view', {
      page_path: window.location.pathname,
      page_location: window.location.href,
      page_title: document.title,
    })
  }, [choice, locale])

  function saveConsent(value: 'granted' | 'denied') {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, value)
    setChoice(value)
    setOpen(false)
    if (value === 'granted') {
      enableAnalytics()
      window.gtag?.('event', 'page_view', {
        page_path: window.location.pathname,
        page_location: window.location.href,
        page_title: document.title,
      })
    } else {
      window.gtag?.('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      })
    }
  }

  return (
    <>
      {open && (
        <section
          aria-label={text.title}
          className="fixed inset-x-3 bottom-3 z-[120] mx-auto max-w-3xl rounded-2xl border border-border bg-card p-5 text-foreground shadow-2xl sm:inset-x-6 sm:bottom-6"
        >
          <h2 className="font-serif text-xl font-semibold text-wood-dark">{text.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text.body}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => saveConsent('granted')} className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-snow transition-opacity hover:opacity-90">{text.accept}</button>
            <button type="button" onClick={() => saveConsent('denied')} className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-wood-dark transition-colors hover:bg-secondary">{text.reject}</button>
          </div>
        </section>
      )}
      {!open && choice && (
        <button type="button" onClick={() => setOpen(true)} className="fixed bottom-3 left-3 z-[110] rounded-full border border-border bg-card/95 px-3 py-2 text-[11px] text-muted-foreground shadow-md backdrop-blur hover:text-foreground">
          {text.settings}
        </button>
      )}
    </>
  )
}
