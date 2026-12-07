import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

const POLIANYTSIA_LAT = 48.344518
const POLIANYTSIA_LON = 24.431973

export type WeatherCondition =
  | 'clear'
  | 'partly-cloudy'
  | 'cloudy'
  | 'fog'
  | 'rain'
  | 'snow'
  | 'storm'
  | 'unknown'

function mapOwmCondition(id: number): WeatherCondition {
  if (id >= 200 && id < 300) return 'storm'
  if (id >= 300 && id < 600) return 'rain'
  if (id >= 600 && id < 700) return 'snow'
  if (id >= 700 && id < 800) return 'fog'
  if (id === 800) return 'clear'
  if (id === 801 || id === 802) return 'partly-cloudy'
  if (id === 803 || id === 804) return 'cloudy'
  return 'unknown'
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

export async function GET() {
  const noStoreHeaders = { 'Cache-Control': 'no-store, max-age=0' }
  const owmKey = process.env.OPENWEATHERMAP_API_KEY?.trim()

  if (owmKey) {
    try {
      const owmUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${POLIANYTSIA_LAT}&lon=${POLIANYTSIA_LON}&units=metric&appid=${encodeURIComponent(owmKey)}`
      const res = await fetch(owmUrl, { cache: 'no-store' })
      if (res.ok) {
        const data = await res.json()
        const temp = typeof data?.main?.temp === 'number' ? data.main.temp : null
        const feelsLike = typeof data?.main?.feels_like === 'number' ? data.main.feels_like : null
        const weatherId = typeof data?.weather?.[0]?.id === 'number' ? data.weather[0].id : null
        if (temp !== null) {
          let forecast: Array<{ date: string; condition: WeatherCondition; high: number | null; low: number | null }> = []
          try {
            const forecastUrl = 'https://api.open-meteo.com/v1/forecast?latitude=' + POLIANYTSIA_LAT + '&longitude=' + POLIANYTSIA_LON + '&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=3&timezone=Europe%2FKyiv'
            const forecastRes = await fetch(forecastUrl, { cache: 'no-store' })
            if (forecastRes.ok) {
              const forecastData = await forecastRes.json()
              forecast = Array.isArray(forecastData?.daily?.time) ? forecastData.daily.time.map((date: string, index: number) => ({ date, condition: mapWmoCondition(forecastData.daily.weather_code?.[index] ?? -1), high: forecastData.daily.temperature_2m_max?.[index] ?? null, low: forecastData.daily.temperature_2m_min?.[index] ?? null })) : []
            }
          } catch {
            // Current weather remains available if forecast service is unavailable
          }
          return NextResponse.json(
            {
              location: 'Polianytsia',
              temperature: temp,
              feelsLike,
              condition: weatherId !== null ? mapOwmCondition(weatherId) : 'unknown',
              forecast,
              source: 'openweathermap',
              updatedAt: new Date().toISOString(),
            },
            { status: 200, headers: noStoreHeaders },
          )
        }
      }
    } catch {
      // Fall back to Open-Meteo if OpenWeatherMap is unavailable
    }
  }

  try {
    const meteoUrl = `https://api.open-meteo.com/v1/forecast?latitude=${POLIANYTSIA_LAT}&longitude=${POLIANYTSIA_LON}&current=temperature_2m,apparent_temperature,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=3&timezone=Europe%2FKyiv`
    const res = await fetch(meteoUrl, { cache: 'no-store' })
    if (!res.ok) {
      return NextResponse.json(
        {
          location: 'Polianytsia',
          temperature: null,
          feelsLike: null,
          condition: 'unknown',
          forecast: [],
          source: null,
          updatedAt: null,
        },
        { status: 200, headers: noStoreHeaders },
      )
    }

    const data = await res.json()
    const temperature =
      typeof data?.current?.temperature_2m === 'number' ? data.current.temperature_2m : null
    const feelsLike =
      typeof data?.current?.apparent_temperature === 'number'
        ? data.current.apparent_temperature
        : null
    const weatherCode =
      typeof data?.current?.weather_code === 'number' ? data.current.weather_code : null

    return NextResponse.json(
      {
        location: 'Polianytsia',
        temperature,
        feelsLike,
        condition: weatherCode !== null ? mapWmoCondition(weatherCode) : 'unknown',
        forecast: Array.isArray(data?.daily?.time) ? data.daily.time.map((date: string, index: number) => ({ date, condition: mapWmoCondition(data.daily.weather_code?.[index] ?? -1), high: data.daily.temperature_2m_max?.[index] ?? null, low: data.daily.temperature_2m_min?.[index] ?? null })) : [],
        source: 'open-meteo',
        updatedAt:
          typeof data?.current?.time === 'string' ? data.current.time : new Date().toISOString(),
      },
      { status: 200, headers: noStoreHeaders },
    )
  } catch {
    return NextResponse.json(
      {
        location: 'Polianytsia',
        temperature: null,
        feelsLike: null,
        condition: 'unknown',
        forecast: [],
        source: null,
        updatedAt: null,
      },
      { status: 200, headers: noStoreHeaders },
    )
  }
}
