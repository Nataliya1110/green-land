import { NextRequest, NextResponse } from 'next/server'

interface BookingPayload {
  name?: unknown
  contact?: unknown
  format?: unknown
  formatLabel?: unknown
  dates?: unknown
  guests?: unknown
  locale?: unknown
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return ''
  return value.trim().slice(0, maxLen)
}

export async function POST(req: NextRequest) {
  let body: BookingPayload
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload' }, { status: 400 })
  }

  const name = cleanText(body.name, 120)
  const contact = cleanText(body.contact, 120)
  const format = cleanText(body.format, 60)
  const formatLabel = cleanText(body.formatLabel, 160)
  const dates = cleanText(body.dates, 160)
  const guests = cleanText(body.guests, 80)
  const locale = cleanText(body.locale, 10) || 'uk'

  if (!name || !contact) {
    return NextResponse.json(
      { ok: false, error: 'Name and contact details are required' },
      { status: 400 },
    )
  }

  const inquiry = {
    id: `gl-${Date.now().toString(36)}`,
    name,
    contact,
    format,
    formatLabel,
    dates,
    guests,
    locale,
    createdAt: new Date().toISOString(),
  }

  const webhookUrl = process.env.BOOKING_WEBHOOK_URL?.trim()
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inquiry),
        cache: 'no-store',
      })
    } catch {
      // Do not block guest confirmation if external webhook is temporarily unreachable
    }
  }

  return NextResponse.json({ ok: true, id: inquiry.id }, { status: 200 })
}
