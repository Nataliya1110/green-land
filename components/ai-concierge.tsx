'use client'

import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Bot, MessageCircle, Send, X, CalendarCheck, Sparkles } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { openBookingModal } from '@/lib/booking'

type ChatMessage = { role: 'user' | 'assistant'; content: string }

const copy = {
  uk: {
    open: 'Відкрити Green Land AI', close: 'Закрити чат', title: 'Green Land AI',
    subtitle: 'Ваш персональний консьєрж у Карпатах', greeting: 'Вітаю! Я Green Land AI — ваш персональний помічник у Green Land. Допоможу підібрати проживання, розповім про послуги та відпочинок у Карпатах. Чим можу допомогти?',
    placeholder: 'Напишіть своє запитання…', send: 'Надіслати', booking: 'Перейти до бронювання',
    quick: ['Підібрати номер', 'Що є для сім’ї з дітьми?', 'Розкажіть про знижку 5%'],
    error: 'Зараз не вдалося отримати відповідь. Будь ласка, спробуйте ще раз або зв’яжіться з адміністратором.'
  },
  ro: {
    open: 'Deschide Green Land AI', close: 'Închide chatul', title: 'Green Land AI',
    subtitle: 'Concierge-ul dumneavoastră personal în Carpați', greeting: 'Bun venit! Sunt Green Land AI, asistentul dumneavoastră personal. Vă pot ajuta să alegeți cazarea și să aflați mai multe despre serviciile și vacanța în Carpați. Cu ce vă pot ajuta?',
    placeholder: 'Scrieți întrebarea…', send: 'Trimite', booking: 'Continuați la rezervare',
    quick: ['Alegeți o cameră', 'Vacanță cu copii', 'Reducerea de 5%'],
    error: 'Nu am putut obține un răspuns. Încercați din nou sau contactați administratorul.'
  },
  ru: {
    open: 'Открыть Green Land AI', close: 'Закрыть чат', title: 'Green Land AI',
    subtitle: 'Ваш персональный консьерж в Карпатах', greeting: 'Добро пожаловать! Я Green Land AI — ваш персональный помощник. Помогу подобрать проживание, расскажу об услугах и отдыхе в Карпатах. Чем могу помочь?',
    placeholder: 'Напишите ваш вопрос…', send: 'Отправить', booking: 'Перейти к бронированию',
    quick: ['Подобрать номер', 'Отдых с детьми', 'Расскажите о скидке 5%'],
    error: 'Не удалось получить ответ. Попробуйте ещё раз или свяжитесь с администратором.'
  },
  en: {
    open: 'Open Green Land AI', close: 'Close chat', title: 'Green Land AI',
    subtitle: 'Your personal Carpathian concierge', greeting: 'Welcome! I’m Green Land AI, your personal assistant. I can help you choose accommodation and discover our services and the Carpathians. How may I help?',
    placeholder: 'Ask your question…', send: 'Send', booking: 'Continue to booking',
    quick: ['Find a room', 'Family stay', 'Tell me about the 5% discount'],
    error: 'I could not get a reply. Please try again or contact our administrator.'
  }
} as const

function detectChatLanguage(value: string): 'uk' | 'ro' | 'ru' | 'en' {
  const text = value.toLowerCase()
  if (/[ăâîșț]/.test(text)) return 'ro'
  if (/[іїєґ]/.test(text) || /\b(дякую|будь ласка|добрий|вітаю|підкажіть|хочу)\b/.test(text)) return 'uk'
  if (/[а-яё]/.test(text)) return 'ru'
  return 'en'
}

export function AiConcierge() {
  const { locale } = useLanguage()
  const defaultLanguage = locale === 'uk' ? 'uk' : locale === 'ro' || locale === 'md' ? 'ro' : 'en'
  const [chatLanguage, setChatLanguage] = useState<'uk' | 'ro' | 'ru' | 'en'>(defaultLanguage)
  const language = chatLanguage
  const t = copy[language]
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [loading, setLoading] = useState(false)
  const visibleMessages = useMemo(() => messages.length ? messages : [{ role: 'assistant' as const, content: t.greeting }], [messages, t.greeting])

  async function sendMessage(value = input) {
    const text = value.trim()
    if (!text || loading) return
    setChatLanguage(detectChatLanguage(text))
    const next = [...messages, { role: 'user' as const, content: text }]
    setMessages(next)
    setInput('')
    setLoading(true)
    try {
      const response = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.slice(-12), locale }),
      })
      const data = await response.json()
      if (!response.ok || typeof data.reply !== 'string') throw new Error('Assistant request failed')
      setMessages([...next, { role: 'assistant', content: data.reply }])
    } catch {
      setMessages([...next, { role: 'assistant', content: t.error }])
    } finally {
      setLoading(false)
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void sendMessage()
  }

  return (
    <div className="fixed bottom-5 right-5 z-[90]">
      {open && (
        <section className="mb-3 flex h-[min(640px,calc(100dvh-110px))] w-[min(390px,calc(100vw-24px))] flex-col overflow-hidden rounded-[28px] border border-[#d8dfd5] bg-[#fbfaf6] shadow-[0_24px_80px_rgba(20,35,24,0.28)]" aria-label={t.title}>
          <header className="flex items-center gap-3 bg-[#263f31] px-4 py-4 text-white">
            <div className="flex size-11 items-center justify-center rounded-full bg-[#e5eadf] text-[#263f31]"><Bot className="size-6" /></div>
            <div className="min-w-0 flex-1">
              <p className="font-serif text-xl leading-tight">{t.title}</p>
              <p className="mt-1 text-[11px] text-white/75">{t.subtitle}</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label={t.close} className="rounded-full p-2 transition hover:bg-white/10"><X className="size-5" /></button>
          </header>
          <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
            {visibleMessages.map((message, index) => (
              <div key={index} className={message.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                <div className={message.role === 'user' ? 'max-w-[88%] rounded-2xl rounded-br-md bg-[#e6ede4] px-3.5 py-3 text-sm leading-relaxed text-[#24382b]' : 'max-w-[92%] rounded-2xl rounded-bl-md border border-[#e7e8df] bg-white px-3.5 py-3 text-sm leading-relaxed text-[#354238] shadow-sm'}>
                  {message.content}
                </div>
              </div>
            ))}
            {messages.length === 0 && (
              <div className="space-y-2 pt-1">
                {t.quick.map((item) => <button key={item} type="button" onClick={() => void sendMessage(item)} className="block w-full rounded-full border border-[#cbd6c9] bg-white px-3 py-2 text-left text-xs text-[#344b39] transition hover:border-[#718c73] hover:bg-[#f0f4ed]">{item}</button>)}
              </div>
            )}
            {loading && <p className="text-xs text-[#748174]">Green Land AI…</p>}
          </div>
          <div className="border-t border-[#e5e7df] bg-white p-3">
            <button type="button" onClick={() => openBookingModal()} className="mb-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#e9efe6] px-3 py-2.5 text-xs font-semibold text-[#294432] transition hover:bg-[#dce7d9]">
              <CalendarCheck className="size-4" /> {t.booking}
            </button>
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <label className="sr-only" htmlFor="green-land-ai-message">{t.placeholder}</label>
              <input id="green-land-ai-message" value={input} onChange={(event) => setInput(event.target.value)} placeholder={t.placeholder} maxLength={1200} className="min-w-0 flex-1 rounded-full border border-[#dfe4dc] bg-[#fbfcfa] px-4 py-3 text-sm text-[#24382b] outline-none placeholder:text-[#8b968b] focus:border-[#718c73]" />
              <button type="submit" disabled={loading || !input.trim()} aria-label={t.send} className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#294432] text-white transition hover:bg-[#365c43] disabled:cursor-not-allowed disabled:opacity-45"><Send className="size-4" /></button>
            </form>
          </div>
        </section>
      )}
      <div className="flex justify-end">
        <button type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? t.close : t.open} className="flex h-14 items-center gap-2 rounded-full bg-[#263f31] px-5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(25,48,31,0.35)] transition hover:-translate-y-0.5 hover:bg-[#355841]">
          {open ? <X className="size-5" /> : <><Sparkles className="size-5" /><span>Green Land AI</span><MessageCircle className="size-4 opacity-80" /></>}
        </button>
      </div>
    </div>
  )
}
