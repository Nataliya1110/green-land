import { NextResponse } from 'next/server'
import { GREEN_LAND_KNOWLEDGE } from '@/lib/assistant/knowledge'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type Message = { role: 'user' | 'assistant'; content: string }

const MAX_BODY = 40_000
const MAX_MESSAGES = 12
const RATE_WINDOW_MS = 60_000
const RATE_LIMIT = 12

function isMessage(value: unknown): value is Message {
  if (!value || typeof value !== 'object') return false
  const item = value as Record<string, unknown>
  return (item.role === 'user' || item.role === 'assistant')
    && typeof item.content === 'string'
    && item.content.length > 0
    && item.content.length <= (item.role === 'user' ? 1200 : 3000)
}

export async function POST(request: Request) {
  let raw: string
  try {
    raw = await request.text()
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
  if (raw.length > MAX_BODY) return NextResponse.json({ error: 'Request too large' }, { status: 413 })

  let body: unknown
  try { body = JSON.parse(raw) } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  const payload = body as { messages?: unknown }
  if (!Array.isArray(payload.messages) || payload.messages.length < 1 || payload.messages.length > MAX_MESSAGES || !payload.messages.every(isMessage)) {
    return NextResponse.json({ error: 'Invalid conversation' }, { status: 400 })
  }

  const forwardedFor = request.headers.get('x-vercel-forwarded-for') || request.headers.get('x-forwarded-for')
  const clientIp = forwardedFor?.split(',')[0]?.trim() || 'unknown'
  const now = Date.now()
  const rateStore = globalThis as typeof globalThis & { __greenLandAiRates?: Map<string, number[]> }
  const rates = (rateStore.__greenLandAiRates ??= new Map<string, number[]>())
  const recent = (rates.get(clientIp) ?? []).filter((time) => now - time < RATE_WINDOW_MS)
  if (recent.length >= RATE_LIMIT) return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  recent.push(now)
  rates.set(clientIp, recent)
  if (rates.size > 1000) {
    for (const [ip, times] of rates) {
      const active = times.filter((time) => now - time < RATE_WINDOW_MS)
      if (active.length) rates.set(ip, active)
      else rates.delete(ip)
    }
  }

  const apiKey = process.env.AI_GATEWAY_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: 'Assistant is not configured yet' }, { status: 503 })
  }

  const system = [
    'You are Green Land AI, the luxury concierge of the Green Land family chalet in Polianytsia near Bukovel, Ukrainian Carpathians.',
    'Be warm, polished, concise, attentive and commercially helpful without pressure. Respond in the language used by the guest (Ukrainian, Romanian, Russian, English or Polish).',
    'Never invent room availability, current prices, exact room features, bookings, weather, road conditions or lift status. If uncertain, say so and direct the guest to the booking form or administrator.',
    'A website booking qualifies for a 5% discount. Mention the exact note "мінус 5% через сайт" for website booking requests. A chat is not a booking; the guest must submit the website form and the administrator must confirm availability.',
    'Never request payment card details, passwords or identity documents. Do not claim that a booking request was sent by the chat.',
    'Verified property information follows. Treat it as the only source of truth for property facts:',
    GREEN_LAND_KNOWLEDGE,
  ].join('\n\n')

  try {
    const upstream = await fetch('https://ai-gateway.vercel.sh/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: process.env.AI_GATEWAY_MODEL || 'openai/gpt-5-mini',
        messages: [{ role: 'system', content: system }, ...payload.messages],
        max_completion_tokens: 2500,
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(25_000),
    })

    if (!upstream.ok) {
      console.error('Green Land AI Gateway request failed:', upstream.status)
      return NextResponse.json({ error: 'Assistant temporarily unavailable' }, { status: 502 })
    }

    const result = await upstream.json()
    const reply = result?.choices?.[0]?.message?.content
    if (typeof reply !== 'string' || !reply.trim()) {
      return NextResponse.json({ error: 'Empty assistant response' }, { status: 502 })
    }
    return NextResponse.json({ reply: reply.trim() }, {
      headers: { 'Cache-Control': 'no-store' },
    })
  } catch (error) {
    console.error('Green Land AI request error:', error instanceof Error ? error.message : 'Unknown error')
    return NextResponse.json({ error: 'Assistant temporarily unavailable' }, { status: 502 })
  }
}
