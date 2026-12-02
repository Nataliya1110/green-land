'use client'

import { useCallback, useEffect, useState } from 'react'
import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Sun,
  Thermometer,
} from 'lucide-react'
import type { WeatherCondition } from '@/app/api/weather/route'
import { useLanguage } from './language-provider'

const OPEN_METEO_FALLBACK =
  'https://api.open-meteo.com/v1/forecast?latitude=48.344518&longitude=24.431973&current=temperature_2m,apparent_temperature,weather_code&timezone=Europe%2FKyiv'

const WEATHER_REFRESH_MS = 5 * 60 * 1000

export interface WeatherState {
  temperature: number | null
  feelsLike: number | null
  condition: WeatherCondition
}

function mapWmoCondition(code: number): WeatherCondition {
  if (code === 0) return 'clear'
  if (code === 1 || code === 2) return 'partly-cloudy'
  if (code === 3) return 'cloudy'
  if (code === 45 || code === 48) return 'fog'
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow'
  if (code >= 95) return 'storm'
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rain'
  return 'unknown'
}

export function WeatherIcon({ condition }: { condition: WeatherCondition }) {
  const cls = 'size-3.5 shrink-0 text-[#a8cc5c]'
  switch (condition) {
    case 'clear':
      return <Sun className={cls} aria-hidden="true" />
    case 'partly-cloudy':
      return <CloudSun className={cls} aria-hidden="true" />
    case 'cloudy':
      return <Cloud className={cls} aria-hidden="true" />
    case 'fog':
      return <CloudFog className={cls} aria-hidden="true" />
    case 'rain':
      return <CloudRain className={cls} aria-hidden="true" />
    case 'snow':
      return <CloudSnow className={cls} aria-hidden="true" />
    case 'storm':
      return <CloudLightning className={cls} aria-hidden="true" />
    default:
      return <Thermometer className={cls} aria-hidden="true" />
  }
}

export function formatTemp(value: number) {
  const rounded = Math.round(value)
  return `${rounded > 0 ? `+${rounded}` : rounded}°C`
}

export function usePolianytsiaWeather() {
  const [weather, setWeather] = useState<WeatherState>({
    temperature: null,
    feelsLike: null,
    condition: 'unknown',
  })

  const fetchWeather = useCallback(async () => {
    try {
      const res = await fetch('/api/weather', { cache: 'no-store' })
      if (res.ok) {
        const data = await res.json()
        if (typeof data?.temperature === 'number') {
          setWeather({
            temperature: data.temperature,
            feelsLike: typeof data.feelsLike === 'number' ? data.feelsLike : null,
            condition: typeof data.condition === 'string' ? (data.condition as WeatherCondition) : 'unknown',
          })
          return
        }
      }
    } catch {
      // Fall through to direct Open-Meteo request
    }

    try {
      const fallbackRes = await fetch(OPEN_METEO_FALLBACK, { cache: 'no-store' })
      if (fallbackRes.ok) {
        const fallbackData = await fallbackRes.json()
        if (typeof fallbackData?.current?.temperature_2m === 'number') {
          const code =
            typeof fallbackData.current.weather_code === 'number'
              ? fallbackData.current.weather_code
              : null
          setWeather({
            temperature: fallbackData.current.temperature_2m,
            feelsLike:
              typeof fallbackData.current.apparent_temperature === 'number'
                ? fallbackData.current.apparent_temperature
                : null,
            condition: code !== null ? mapWmoCondition(code) : 'unknown',
          })
        }
      }
    } catch {
      // Ignore transient network errors; static status stays displayed
    }
  }, [])

  useEffect(() => {
    fetchWeather()
    const timer = window.setInterval(fetchWeather, WEATHER_REFRESH_MS)
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        fetchWeather()
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [fetchWeather])

  return weather
}

export function WeatherWidget({ weather: providedWeather }: { weather?: WeatherState }) {
  const { t } = useLanguage()
  const localWeather = usePolianytsiaWeather()
  const weather = providedWeather ?? localWeather

  if (weather.temperature === null) {
    return null
  }

  const conditionLabel = t.topBar.conditions[weather.condition]
  const tooltip =
    weather.feelsLike !== null
      ? `${t.topBar.weatherTitle} · ${t.topBar.feelsLike} ${formatTemp(weather.feelsLike)}`
      : t.topBar.weatherTitle

  return (
    <div
      className="inline-flex items-center gap-2 rounded-md border border-snow/15 bg-wood-dark/55 px-2.5 py-0.5 text-xs text-snow/90"
      title={tooltip}
      aria-label={t.topBar.weatherTitle}
    >
      <WeatherIcon condition={weather.condition} />
      <span className="text-snow/75">{t.topBar.locationName}</span>
      <strong className="font-semibold tabular-nums text-snow">
        {formatTemp(weather.temperature)}
      </strong>
      {weather.condition !== 'unknown' && (
        <span className="hidden text-snow/65 sm:inline">· {conditionLabel}</span>
      )}
    </div>
  )
}
