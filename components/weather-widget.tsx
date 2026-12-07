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
  'https://api.open-meteo.com/v1/forecast?latitude=48.344518&longitude=24.431973&current=temperature_2m,apparent_temperature,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=3&timezone=Europe%2FKyiv'

const WEATHER_REFRESH_MS = 5 * 60 * 1000

export interface ForecastDay { date: string; condition: WeatherCondition; high: number | null; low: number | null }

export interface WeatherState {
  temperature: number | null
  feelsLike: number | null
  condition: WeatherCondition
  forecast: ForecastDay[]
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
    forecast: [],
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
            forecast: Array.isArray(data.forecast) ? data.forecast : [],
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
            forecast: Array.isArray(fallbackData?.daily?.time) ? fallbackData.daily.time.map((date: string, index: number) => ({ date, condition: mapWmoCondition(fallbackData.daily.weather_code?.[index] ?? -1), high: fallbackData.daily.temperature_2m_max?.[index] ?? null, low: fallbackData.daily.temperature_2m_min?.[index] ?? null })) : [],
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
        {weather.temperature === null ? '—°C' : formatTemp(weather.temperature)}
      </strong>
      {weather.condition !== 'unknown' && (
        <span className="hidden text-snow/65 sm:inline">· {conditionLabel}</span>
      )}
      <details className="relative ml-1">
        <summary className="cursor-pointer list-none rounded px-1.5 py-0.5 text-[11px] font-medium text-[#c8e49a] hover:bg-snow/10 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#a8cc5c]">
          {t.topBar.forecastLabel}
        </summary>
        <div className="absolute right-0 top-full z-[70] mt-2 w-52 rounded-lg border border-snow/15 bg-[#243128] p-3 text-snow shadow-xl">
          <p className="mb-2 text-xs font-semibold">{t.topBar.forecastTitle}</p>
          {weather.forecast.length ? weather.forecast.map((day) => (
            <div key={day.date} className="flex items-center justify-between gap-2 border-t border-snow/10 py-2 text-xs">
              <span className="min-w-0">{new Intl.DateTimeFormat(t.topBar.forecastLocale, { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Europe/Kyiv' }).format(new Date(day.date + 'T12:00:00'))}</span>
              <span className="flex items-center gap-1"><WeatherIcon condition={day.condition} /><span className="tabular-nums">{day.high === null ? '—' : formatTemp(day.high)} / {day.low === null ? '—' : formatTemp(day.low)}</span></span>
            </div>
          )) : <p className="text-xs text-snow/65">{t.topBar.forecastUnavailable}</p>}
        </div>
      </details>
    </div>
  )
}
