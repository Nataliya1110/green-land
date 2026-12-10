import { NextResponse } from 'next/server'
import { bookingAdditionalServices } from '@/lib/booking-services'

export const runtime = 'nodejs'

type BookingPayload = {
  name?: unknown
  contact?: unknown
  format?: unknown
  formatLabel?: unknown
  dates?: unknown
  guests?: unknown
  website?: unknown
  requestType?: unknown
  certificateType?: unknown
  recipientName?: unknown
  amount?: unknown
  greeting?: unknown
  additionalServices?: unknown
}

function cleanText(value: unknown, maxLength: number): string {
  return typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLength) : ''
}

export async function POST(request: Request) {
  let rawBody: string
  try {
    rawBody = await request.text()
    if (rawBody.length > 16_384) {
      return NextResponse.json({ ok: false, error: 'Завеликий розмір заявки.' }, { status: 413 })
    }
  } catch {
    return NextResponse.json({ ok: false, error: 'Не вдалося прочитати заявку.' }, { status: 400 })
  }

  let payload: unknown
  try {
    payload = JSON.parse(rawBody)
  } catch {
    return NextResponse.json({ ok: false, error: 'Некоректні дані заявки.' }, { status: 400 })
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return NextResponse.json({ ok: false, error: 'Некоректні дані заявки.' }, { status: 400 })
  }

  const body = payload as BookingPayload

  // Honeypot: quietly accept bot submissions without forwarding them to Telegram.
  if (cleanText(body.website, 200)) {
    return NextResponse.json({ ok: true }, { status: 200 })
  }

  // Best-effort per-instance rate limit. For distributed protection, use a shared store/WAF.
  const forwardedFor = request.headers.get('x-vercel-forwarded-for') || request.headers.get('x-forwarded-for')
  const clientIp = forwardedFor?.split(',')[0]?.trim() || 'unknown'
  const now = Date.now()
  const windowMs = 10 * 60 * 1000
  const maxRequests = 5
  const rateStore = globalThis as typeof globalThis & { __greenLandBookingRates?: Map<string, number[]> }
  const rates = (rateStore.__greenLandBookingRates ??= new Map<string, number[]>())
  const recent = (rates.get(clientIp) ?? []).filter((time) => now - time < windowMs)
  if (recent.length >= maxRequests) {
    return NextResponse.json({ ok: false, error: 'Забагато заявок. Будь ласка, зачекайте та спробуйте пізніше.' }, { status: 429 })
  }
  recent.push(now)
  rates.set(clientIp, recent)
  if (rates.size > 1000) {
    for (const [ip, times] of rates) {
      const active = times.filter((time) => now - time < windowMs)
      if (active.length) rates.set(ip, active)
      else rates.delete(ip)
    }
  }
  const name = cleanText(body.name, 120)
  const contact = cleanText(body.contact, 120)
  const format = cleanText(body.formatLabel, 180) || cleanText(body.format, 60) || 'Не вказано'
  const dates = cleanText(body.dates, 160) || 'Не вказано'
  const guests = cleanText(body.guests, 80) || 'Не вказано'
  const requestedServiceIds = Array.isArray(body.additionalServices)
    ? body.additionalServices.filter((value): value is string => typeof value === 'string').map((value) => cleanText(value, 40))
    : []
  const selectedServices = bookingAdditionalServices.filter(
    (service) => service.enabled && requestedServiceIds.includes(service.id),
  )

  const isGiftCertificate = cleanText(body.requestType, 40) === 'gift_certificate'
  const recipientName = cleanText(body.recipientName, 120)

  if (!name || !contact || (isGiftCertificate && !recipientName)) {
    // Log only presence flags; never log submitted personal data.
    console.warn('Booking request rejected: required fields missing', {
      hasName: Boolean(name),
      hasContact: Boolean(contact),
      hasRecipient: !isGiftCertificate || Boolean(recipientName),
    })
    return NextResponse.json(
      { ok: false, error: 'Будь ласка, заповніть ім’я, контакт та ім’я отримувача сертифіката.' },
      { status: 400 },
    )
  }

  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

  if (!token || !chatId) {
    console.error('Booking notification is not configured: missing Telegram environment variables.')
    return NextResponse.json(
      { ok: false, error: 'Форма тимчасово недоступна. Будь ласка, спробуйте пізніше або зателефонуйте нам.' },
      { status: 503 },
    )
  }

  const certificateType = cleanText(body.certificateType, 140) || format
  const amount = cleanText(body.amount, 100) || 'Узгодити з менеджером'
  const greeting = cleanText(body.greeting, 600) || 'Не вказано'

  const message = isGiftCertificate
    ? [
        '🎁 НОВА ЗАЯВКА НА ПОДАРУНКОВИЙ СЕРТИФІКАТ — GREEN LAND',
        '',
        `Тип сертифіката: ${certificateType}`,
        `Покупець: ${name}`,
        `Контакт: ${contact}`,
        `Одержувач: ${recipientName}`,
        `Номінал / побажання: ${amount}`,
        `Персональне привітання: ${greeting}`,
      ].join('\n')
    : [
        '🔔 НОВА ЗАЯВКА НА БРОНЮВАННЯ — GREEN LAND',
        '🏷️ ЗНИЖКА −5% — бронювання через сайт GREEN LAND (врахувати під час розрахунку)',
        '',
        `Ім’я: ${name}`,
        `Контакт: ${contact}`,
        `Формат розміщення: ${format}`,
        `Бажані дати: ${dates}`,
        `Кількість гостей: ${guests}`,
        ...(selectedServices.length
          ? ['', 'Додаткові послуги (потрібне погодження з менеджером):', ...selectedServices.map((service) => `• ${service.label}`)]
          : []),
      ].join('\n')

  try {
    const telegramResponse = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        disable_web_page_preview: true,
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    })

    const telegramResult = await telegramResponse.json()
    if (!telegramResponse.ok || !telegramResult.ok) {
      // Log Telegram's safe error details for diagnosis; never log the bot token or request URL.
      const telegramError = typeof telegramResult?.description === 'string' ? telegramResult.description : 'No Telegram error description returned'
      const telegramErrorCode = telegramResult?.error_code ?? telegramResponse.status
      console.error('Telegram booking notification failed:', { status: telegramResponse.status, error_code: telegramErrorCode, description: telegramError })
      return NextResponse.json(
        { ok: false, error: 'Не вдалося передати заявку адміністратору. Будь ласка, спробуйте ще раз.' },
        { status: 502 },
      )
    }

    return NextResponse.json({ ok: true }, { status: 200 })
  } catch (error) {
    console.error('Telegram booking notification request failed:', error instanceof Error ? error.message : 'Unknown error')
    return NextResponse.json(
      { ok: false, error: 'Помилка зв’язку. Будь ласка, спробуйте ще раз.' },
      { status: 502 },
    )
  }
}
