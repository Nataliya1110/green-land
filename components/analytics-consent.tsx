'use client'

import { useEffect } from 'react'
import { ANALYTICS_CONSENT_KEY } from '@/lib/analytics'

const GTM_ID = 'GTM-K95S4TJP'
const GA_ID = 'G-GQCDTNFWR5'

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
  useEffect(() => {
    // No cookie popup: honor an existing choice, but do not enable analytics
    // for visitors who have not explicitly consented before.
    if (window.localStorage.getItem(ANALYTICS_CONSENT_KEY) === 'granted') {
      enableAnalytics()
    }
  }, [])

  return null
}
