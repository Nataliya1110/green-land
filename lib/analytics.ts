export const ANALYTICS_CONSENT_KEY = 'greenland-analytics-consent'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
}

export function trackBookingSuccess(format: string, locale: string) {
  try {
    if (window.localStorage.getItem(ANALYTICS_CONSENT_KEY) !== 'granted') return
    window.gtag?.('event', 'booking_success', {
      booking_format: format,
      language: locale,
    })
  } catch {
    // Analytics must never interrupt booking submission.
  }
}
