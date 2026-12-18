'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { CalendarCheck, MessageCircle, Send, Sparkles, X } from 'lucide-react'
import { useLanguage } from './language-provider'
import { openBookingModal } from '@/lib/booking'
import { findSiteAnswer } from '@/lib/assistant/site-answer'

type Message = { role: 'user' | 'assistant'; content: string; fromSite?: boolean }

const labels = {
  uk: { assistant: 'ШІ-помічник', ask: 'Запитайте нас', source: 'Зі знань сайту' },
  en: { assistant: 'AI assistant', ask: 'Ask us', source: 'From the website FAQ' },
  ro: { assistant: 'Asistent AI', ask: 'Întrebați-ne', source: 'Din informațiile site-ului' },
  md: { assistant: 'Asistent AI', ask: 'Întrebați-ne', source: 'Din informațiile site-ului' },
  pl: { assistant: 'Asystent AI', ask: 'Zapytaj nas', source: 'Z informacji na stronie' },
} as const

const copy = {
  uk: {
    subtitle: 'Ваш помічник у Карпатах', open: 'Відкрити помічника', close: 'Закрити чат',
    greeting: 'Вітаю! Я помічник Green Land. Допоможу обрати проживання та розповім про послуги. Чим можу допомогти?',
    placeholder: 'Ваше запитання…', send: 'Надіслати', booking: 'Залишити заявку',
    quick: ['Підібрати номер', 'Відпочинок з дітьми', 'Знижка 5%'],
    error: 'Не вдалося отримати відповідь. Спробуйте ще раз або зв’яжіться з адміністратором.',
  },
  en: {
    subtitle: 'Your Carpathian assistant', open: 'Open assistant', close: 'Close chat',
    greeting: 'Welcome! I’m the Green Land assistant. I can help you choose accommodation and learn about our services. How may I help?',
    placeholder: 'Your question…', send: 'Send', booking: 'Request a booking',
    quick: ['Find a room', 'Family stay', '5% discount'],
    error: 'Could not get a reply. Please try again or contact the administrator.',
  },
  ro: {
    subtitle: 'Asistentul dumneavoastră în Carpați', open: 'Deschide asistentul', close: 'Închide chatul',
    greeting: 'Bun venit! Sunt asistentul Green Land. Vă pot ajuta să alegeți cazarea și să aflați despre servicii. Cu ce vă pot ajuta?',
    placeholder: 'Întrebarea dumneavoastră…', send: 'Trimite', booking: 'Solicită o rezervare',
    quick: ['Alegeți o cameră', 'Vacanță cu copii', 'Reducerea de 5%'],
    error: 'Nu am putut obține un răspuns. Încercați din nou sau contactați administratorul.',
  },
  md: {
    subtitle: 'Asistentul dumneavoastră în Carpați', open: 'Deschide asistentul', close: 'Închide chatul',
    greeting: 'Bun venit! Sunt asistentul Green Land. Vă pot ajuta să alegeți cazarea și să aflați despre servicii. Cu ce vă pot ajuta?',
    placeholder: 'Întrebarea dumneavoastră…', send: 'Trimite', booking: 'Solicită o rezervare',
    quick: ['Alegeți o cameră', 'Vacanță cu copii', 'Reducerea de 5%'],
    error: 'Nu am putut obține un răspuns. Încercați din nou sau contactați administratorul.',
  },
  pl: {
    subtitle: 'Twój asystent w Karpatach', open: 'Otwórz asystenta', close: 'Zamknij czat',
    greeting: 'Witaj! Jestem asystentem Green Land. Pomogę wybrać nocleg i opowiem o usługach. W czym mogę pomóc?',
    placeholder: 'Twoje pytanie…', send: 'Wyślij', booking: 'Wyślij zapytanie',
    quick: ['Wybierz pokój', 'Wypoczynek z dziećmi', 'Zniżka 5%'],
    error: 'Nie udało się uzyskać odpowiedzi. Spróbuj ponownie lub skontaktuj się z administratorem.',
  },
} as const

export function AiConcierge() {
  const { locale } = useLanguage()
  const t = copy[locale]
  const label = labels[locale]
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const end = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  useEffect(() => {
    if (open) end.current?.scrollIntoView({ block: 'nearest' })
  }, [messages, loading, error, open])

  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  async function sendMessage(value: string) {
    const content = value.trim()
    if (!content || loading) return
    const next: Message[] = [...messages, { role: 'user', content }]
    setMessages(next)
    setInput('')
    setError(false)
    setLoading(true)
    try {
      const response = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.slice(-12) }),
        signal: AbortSignal.timeout(15000),
      })
      const data = await response.json()
      if (!response.ok || typeof data.reply !== 'string') throw new Error('Assistant unavailable')
      setMessages([...next, { role: 'assistant', content: data.reply.slice(0, 3000) }])
    } catch {
      const answer = findSiteAnswer(content, locale)
      if (answer) {
        setMessages([...next, { role: 'assistant', content: answer, fromSite: true }])
      } else {
        setMessages(messages)
        setInput(content)
        setError(true)
      }
    } finally {
      setLoading(false)
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void sendMessage(input)
  }

  return (
    <div className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-3 z-[90] flex flex-col items-end sm:right-5 lg:bottom-5">
      {open && (
        <section aria-label="Green Land AI" className="mb-3 flex h-[min(600px,calc(100dvh-180px))] w-[min(390px,calc(100vw-24px))] flex-col overflow-hidden rounded-[26px] border border-[#d8dfd5] bg-[#fbfaf6] shadow-[0_24px_80px_rgba(20,35,24,0.28)] lg:h-[min(600px,calc(100dvh-110px))]">
          <header className="flex items-center gap-3 bg-[#263f31] px-4 py-4 text-white">
            <span className="flex size-11 items-center justify-center rounded-full bg-[#e5eadf] text-[#263f31]"><Sparkles className="size-6" aria-hidden="true" /></span>
            <div className="min-w-0 flex-1">
              <p className="font-serif text-xl leading-tight">Green Land AI</p>
              <p className="mt-1 text-xs text-white/75">{t.subtitle}</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label={t.close} className="rounded-full p-2 hover:bg-white/10"><X className="size-5" /></button>
          </header>
          <div className="flex-1 space-y-3 overflow-y-auto p-4" role="log" aria-live="polite">
            <p className="rounded-2xl rounded-bl-md border border-[#e7e8df] bg-white px-3.5 py-3 text-sm leading-relaxed text-[#354238]">{t.greeting}</p>
            {messages.map((message, index) => (
              <div key={index} className={message.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                <div className={message.role === 'user'
                  ? 'max-w-[88%] whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-[#e6ede4] px-3.5 py-3 text-sm text-[#24382b]'
                  : 'max-w-[92%] whitespace-pre-wrap break-words rounded-2xl rounded-bl-md border border-[#e7e8df] bg-white px-3.5 py-3 text-sm leading-relaxed text-[#354238]'}>{message.content}
                  {message.fromSite && <span className="mt-2 block text-xs text-[#647262]">{label.source}</span>}
                </div>
              </div>
            ))}
            {!messages.length && <div className="space-y-2">{t.quick.map((item) => (
              <button key={item} type="button" onClick={() => void sendMessage(item)} className="block w-full rounded-full border border-[#cbd6c9] bg-white px-3 py-2 text-left text-xs text-[#344b39] hover:bg-[#f0f4ed]">{item}</button>
            ))}</div>}
            {loading && <p className="text-xs text-[#748174]">Green Land AI…</p>}
            {error && <p role="alert" className="text-sm text-[#714331]">{t.error} <a href="tel:+380672191717" className="font-semibold underline">+380 67 219 17 17</a></p>}
            <div ref={end} />
          </div>
          <div className="border-t border-[#e5e7df] bg-white p-3">
            <button type="button" onClick={() => { setOpen(false); openBookingModal() }} className="mb-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#e9efe6] px-3 py-2.5 text-xs font-semibold text-[#294432] hover:bg-[#dce7d9]">
              <CalendarCheck className="size-4" aria-hidden="true" /> {t.booking}
            </button>
            <form onSubmit={submit} className="flex items-center gap-2">
              <label className="sr-only" htmlFor="green-land-ai-message">{t.placeholder}</label>
              <input ref={inputRef} id="green-land-ai-message" value={input} onChange={(event) => setInput(event.target.value)} placeholder={t.placeholder} maxLength={1200} className="min-w-0 flex-1 rounded-full border border-[#dfe4dc] bg-[#fbfcfa] px-4 py-3 text-sm text-[#24382b] focus:outline-2 focus:outline-[#718c73]" />
              <button type="submit" disabled={loading || !input.trim()} aria-label={t.send} className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#294432] text-white disabled:opacity-45"><Send className="size-4" /></button>
            </form>
          </div>
        </section>
      )}
      <button type="button" aria-expanded={open} aria-label={open ? t.close : t.open} onClick={() => setOpen((value) => !value)} className="flex min-h-16 items-center gap-3 rounded-full border-2 border-[#f4d587] bg-[#21452d] px-3 pr-5 text-white shadow-[0_6px_28px_rgba(0,0,0,0.42)] transition hover:bg-[#315b3d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f4d587]">
        <span className="flex size-11 items-center justify-center rounded-full bg-[#f4d587] text-[#21452d]">{open ? <X className="size-6" /> : <Sparkles className="size-6" />}</span>
        {!open && <><span className="text-left leading-tight"><span className="block text-base font-bold">{label.assistant}</span><span className="block text-xs text-[#f4d587]">{label.ask} · Green Land</span></span><MessageCircle className="size-5" /></>}
      </button>
    </div>
  )
}
