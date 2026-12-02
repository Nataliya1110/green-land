'use client'

import { useEffect, useState } from 'react'
import { Clock, MapPin } from 'lucide-react'
import { conversionContent } from '@/lib/i18n-conversion'
import { useLanguage } from './language-provider'
import { usePolianytsiaWeather, WeatherWidget } from './weather-widget'

function formatBukovelTime() {
  return new Intl.DateTimeFormat('uk-UA', {
    timeZone: 'Europe/Kyiv',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(new Date())
}

export function LocalConditions() {
  const { locale, t } = useLanguage()
  const [time, setTime] = useState<string | null>(null)
  const weather = usePolianytsiaWeather()

  useEffect(() => {
    setTime(formatBukovelTime())
    const clockTimer = window.setInterval(() => {
      setTime(formatBukovelTime())
    }, 1000)

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        setTime(formatBukovelTime())
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      window.clearInterval(clockTimer)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  const isLiveReady = time !== null && weather.temperature !== null

  if (!isLiveReady) {
    return (
      <div className="flex items-center gap-1.5 text-xs font-medium text-snow/90">
        <MapPin className="size-3.5 shrink-0 text-[#a8cc5c]" aria-hidden="true" />
        <span>{conversionContent[locale].topBarStatus}</span>
      </div>
    )
  }

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-snow/85">
      <span className="flex items-center gap-1.5" title={t.topBar.timeTitle}>
        <Clock className="size-3.5 text-[#a8cc5c]" aria-hidden="true" />
        <span>
          {t.topBar.localTime}{' '}
          <strong className="font-medium tabular-nums text-snow">{time}</strong>
        </span>
      </span>

      <WeatherWidget weather={weather} />
    </div>
  )
}
