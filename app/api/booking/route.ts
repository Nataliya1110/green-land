import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

type BookingRequest = {
  name?: unknown
  phone?: unknown
  checkIn?: unknown
  checkOut?: unknown
  guests?: unknown
}

export async function POST(request: Request) {
  let body: BookingRequest

  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Некоректні дані заявки.' }, { status: 400 })
  }

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const phone = typeof body.phone === 'string' ? body.phone.trim() : ''
  const checkIn = typeof body.checkIn === 'string' ? body.checkIn : ''
  const checkOut = typeof body.checkOut === 'string' ? body.checkOut : ''
  const guests = Number(body.guests)

  if (!name || name.length > 100 || !phone || phone.length > 30 || !/^\d{4}-\d{2}-\d{2}$/.test(checkIn) || !/^\d{4}-\d{2}-\d{2}$/.test(checkOut) || checkOut <= checkIn || !Number.isInteger(guests) || guests < 1 || guests > 10) {
    return NextResponse.json({ error: 'Перевірте правильність заповнення форми.' }, { status: 400 })
  }

  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

  if (!token || !chatId) {
    console.error('Booking notification is not configured: missing Telegram environment variables.')
    return NextResponse.json({ error: 'Форма тимчасово налаштовується. Будь ласка, спробуйте пізніше або зв’яжіться з нами телефоном.' }, { status: 503 })
  }

  const text = [
    '🔔 НОВА ЗАЯВКА НА БРОНЮВАННЯ — GREEN LAND',
    '',
    `Ім’я: ${name}`,
    `Телефон: ${phone}`,
    `Заїзд: ${checkIn}`,
    `Виїзд: ${checkOut}`,
    `Кількість гостей: ${guests}`,
  ].join('\n')

  try {
    const telegramResponse = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    })

    if (!telegramResponse.ok) {
      console.error('Telegram notification failed with status:', telegramResponse.status)
      return NextResponse.json({ error: 'Не вдалося передати заявку адміністратору. Будь ласка, спробуйте ще раз.' }, { status: 502 })
    }

    const telegramResult = await telegramResponse.json()
    if (!telegramResult.ok) {
      console.error('Telegram API rejected booking notification.')
      return NextResponse.json({ error: 'Не вдалося передати заявку адміністратору. Будь ласка, спробуйте ще раз.' }, { status: 502 })
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Telegram notification request failed:', error instanceof Error ? error.message : 'Unknown error')
    return NextResponse.json({ error: 'Помилка зв’язку. Будь ласка, спробуйте ще раз.' }, { status: 502 })
  }
}
