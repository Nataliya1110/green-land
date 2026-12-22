'use client'

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react'
import { Leaf, MessageCircle, Send, Sparkles, X } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'

type Message = { role: 'user' | 'model'; text: string }

const copy = {
  uk: {
    subtitle: 'Ваш особистий консьєрж у Карпатах',
    greeting: 'Вітаю! Я Green Land AI — ваш цифровий консьєрж. Допоможу дізнатися більше про відпочинок у нашому шале, ресторан, послуги та Карпати. Чим можу допомогти?',
    placeholder: 'Напишіть своє запитання…', send: 'Надіслати', open: 'Відкрити Green Land AI',
    close: 'Закрити асистента', thinking: 'Green Land AI друкує…',
    error: 'Не вдалося отримати відповідь. Спробуйте ще раз.',
    suggestions: ['Які у вас є номери?', 'Чи можна з домашніми тваринами?', 'Як дістатися до Буковеля?'],
    note: 'AI може помилятися. Точні ціни та вільні дати підтверджує адміністрація.',
  },
  en: {
    subtitle: 'Your personal Carpathian concierge',
    greeting: 'Welcome! I’m Green Land AI, your digital concierge. I can help with your stay, our restaurant, services and things to do in the Carpathians. How can I help?',
    placeholder: 'Ask us anything…', send: 'Send', open: 'Open Green Land AI',
    close: 'Close assistant', thinking: 'Green Land AI is typing…',
    error: 'Could not get a reply. Please try again.',
    suggestions: ['What rooms do you offer?', 'Are pets welcome?', 'How do I get to Bukovel?'],
    note: 'AI can make mistakes. The team confirms exact rates and availability.',
  },
  ro: {
    subtitle: 'Concierge-ul tău personal în Carpați',
    greeting: 'Bun venit! Sunt Green Land AI, concierge-ul tău digital. Te pot ajuta cu cazarea, restaurantul, serviciile și activitățile din Carpați. Cu ce te pot ajuta?',
    placeholder: 'Scrie întrebarea…', send: 'Trimite', open: 'Deschide Green Land AI',
    close: 'Închide asistentul', thinking: 'Green Land AI scrie…',
    error: 'Nu am putut obține un răspuns. Încearcă din nou.',
    suggestions: ['Ce camere aveți?', 'Sunt acceptate animalele?', 'Cum ajung la Bukovel?'],
    note: 'AI poate greși. Echipa confirmă tarifele și disponibilitatea.',
  },
  md: {
    subtitle: 'Concierge-ul tău personal în Carpați',
    greeting: 'Bun venit! Sunt Green Land AI, concierge-ul tău digital. Te pot ajuta cu cazarea, restaurantul, serviciile și activitățile din Carpați. Cu ce te pot ajuta?',
    placeholder: 'Scrie întrebarea…', send: 'Trimite', open: 'Deschide Green Land AI',
    close: 'Închide asistentul', thinking: 'Green Land AI scrie…',
    error: 'Nu am putut obține un răspuns. Încearcă din nou.',
    suggestions: ['Ce camere aveți?', 'Sunt acceptate animalele?', 'Cum ajung la Bukovel?'],
    note: 'AI poate greși. Echipa confirmă tarifele și disponibilitatea.',
  },
  pl: {
    subtitle: 'Twój osobisty concierge w Karpatach',
    greeting: 'Witamy! Jestem Green Land AI, Twoim cyfrowym concierge. Pomogę w sprawach pobytu, restauracji, usług i atrakcji w Karpatach. W czym mogę pomóc?',
    placeholder: 'Napisz pytanie…', send: 'Wyślij', open: 'Otwórz Green Land AI',
    close: 'Zamknij asystenta', thinking: 'Green Land AI pisze…',
    error: 'Nie udało się uzyskać odpowiedzi. Spróbuj ponownie.',
    suggestions: ['Jakie macie pokoje?', 'Czy akceptujecie zwierzęta?', 'Jak dojechać do Bukowela?'],
    note: 'AI może się mylić. Zespół potwierdza ceny i dostępność.',
  },
} as const

export function GreenLandAssistant() {
  const { locale } = useLanguage()
  const t = copy[locale]
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const endRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
      inputRef.current?.focus()
    }
  }, [open, messages, loading])

  async function sendMessage(text: string) {
    const trimmed = text.trim()
    if (!trimmed || loading) return
    const nextMessages: Message[] = [...messages, { role: 'user', text: trimmed }]
    setMessages(nextMessages)
    setInput('')
    setLoading(true)
    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages.slice(-12) }),
      })
      const data = await response.json()
      if (!response.ok || typeof data.reply !== 'string') {
        throw new Error(typeof data.error === 'string' ? data.error : t.error)
      }
      setMessages((current) => [...current, { role: 'model', text: data.reply }])
    } catch (error) {
      const message = error instanceof Error ? error.message : t.error
      setMessages((current) => [...current, { role: 'model', text: message }])
    } finally {
      setLoading(false)
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void sendMessage(input)
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      void sendMessage(input)
    }
  }

  return (
    <div className="fixed right-4 top-[calc(5.25rem+3cm)] z-[80] flex flex-col items-end gap-3 sm:right-7 sm:top-[calc(5.5rem+3cm)]">
      {open && (
        <section
          aria-label="Green Land AI"
          className="flex h-[min(680px,calc(100dvh-7rem))] max-h-[min(680px,calc(100dvh-7rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-[1.5rem] border border-[#d9d2c5] bg-[#fbfaf6] shadow-[0_24px_80px_rgba(26,35,25,0.28)]"
        >
          <header className="relative overflow-hidden bg-[#263d2d] px-5 pb-5 pt-5 text-[#faf8f1]">
            <div className="pointer-events-none absolute -right-8 -top-12 size-40 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-1 -top-6 size-24 rounded-full border border-white/10" />
            <div className="relative flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full border border-[#b7cb8a]/50 bg-white/10 text-[#d5e7ad]">
                  <Leaf className="size-5" />
                </span>
                <div>
                  <p className="font-serif text-xl tracking-wide">Green Land AI</p>
                  <p className="mt-0.5 text-[11px] text-white/70">{t.subtitle}</p>
                </div>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label={t.close} className="rounded-full p-2 text-white/75 transition hover:bg-white/10 hover:text-white">
                <X className="size-5" />
              </button>
            </div>
            <div className="relative mt-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[#d5e7ad]">
              <span className="size-1.5 rounded-full bg-[#b8d77a]" /> Online concierge
            </div>
          </header>

          <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5" aria-live="polite">
            <div className="flex items-start gap-2.5">
              <span className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#e8eee2] text-[#35533b]"><Sparkles className="size-3.5" /></span>
              <p className="max-w-[88%] rounded-2xl rounded-tl-sm bg-[#eef1e9] px-4 py-3 text-[13px] leading-relaxed text-[#354034]">{t.greeting}</p>
            </div>

            {messages.map((message, index) => (
              <div key={index} className={message.role === 'user' ? 'flex justify-end' : 'flex items-start gap-2.5'}>
                {message.role === 'model' && <span className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#e8eee2] text-[#35533b]"><Leaf className="size-3.5" /></span>}
                <p className={message.role === 'user'
                  ? 'max-w-[86%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-[#304a36] px-4 py-3 text-[13px] leading-relaxed text-white'
                  : 'max-w-[88%] whitespace-pre-wrap rounded-2xl rounded-tl-sm bg-[#eef1e9] px-4 py-3 text-[13px] leading-relaxed text-[#354034]'}>{message.text}</p>
              </div>
            ))}

            {messages.length === 0 && (
              <div className="ml-9 flex flex-wrap gap-2">
                {t.suggestions.map((suggestion) => (
                  <button key={suggestion} type="button" onClick={() => void sendMessage(suggestion)} className="rounded-full border border-[#d8dfd1] bg-white px-3 py-2 text-left text-[11px] text-[#435641] transition hover:border-[#8ca66b] hover:bg-[#f3f6ef]">
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="ml-9 rounded-2xl bg-[#eef1e9] px-4 py-3 text-xs text-[#66745f]">{t.thinking}</div>
            )}
            <div ref={endRef} />
          </div>

          <div className="border-t border-[#e6e2d9] bg-white/80 px-4 pb-3 pt-3">
            <form onSubmit={onSubmit} className="flex items-center gap-2 rounded-full border border-[#d9dfd3] bg-[#fbfcf9] p-1.5 pl-4 focus-within:border-[#8da36f]">
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={onKeyDown}
                placeholder={t.placeholder}
                aria-label={t.placeholder}
                maxLength={1000}
                className="min-w-0 flex-1 bg-transparent py-2 text-[13px] text-[#28362a] outline-none placeholder:text-[#8b9487]"
              />
              <button type="submit" disabled={!input.trim() || loading} aria-label={t.send} className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#304a36] text-white transition hover:bg-[#426044] disabled:cursor-not-allowed disabled:opacity-40">
                <Send className="size-4" />
              </button>
            </form>
            <p className="mt-2 px-1 text-center text-[9px] leading-relaxed text-[#92968c]">{t.note}</p>
          </div>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? t.close : t.open}
        aria-expanded={open}
        className="group flex items-center gap-3 rounded-full border border-[#d9e2cc]/50 bg-[#2d4733] py-2.5 pl-3 pr-5 text-white shadow-[0_12px_35px_rgba(31,53,35,0.35)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#3a5a40] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9ebd70]"
      >
        <span className="relative flex size-10 items-center justify-center rounded-full bg-white/10 text-[#d6e8ae]">
          {open ? <X className="size-5" /> : <MessageCircle className="size-5" />}
          {!open && <span className="absolute right-0 top-0 size-2.5 rounded-full border-2 border-[#2d4733] bg-[#b9d77c]" />}
        </span>
        <span className="text-left">
          <span className="block font-serif text-base leading-tight">Green Land AI</span>
          <span className="block text-[9px] tracking-wide text-white/65">{t.subtitle}</span>
        </span>
      </button>
    </div>
  )
}
