'use client'

import { useState, type FormEvent } from 'react'
import { CalendarDays, Check, Clipboard, MessageCircle, Users } from 'lucide-react'

const instagramDirect = 'https://ig.me/m/green_land_bukovel'

export function Booking() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)

  function prepareRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (checkOut <= checkIn) {
      setMessage('Дата виїзду має бути пізніше за дату заїзду.')
      return
    }

    const request = [
      'Вітаю! Хочу уточнити можливість бронювання GREEN LAND.',
      '',
      `Ім’я: ${name.trim()}`,
      `Телефон: ${phone.trim()}`,
      `Заїзд: ${checkIn}`,
      `Виїзд: ${checkOut}`,
      `Кількість гостей: ${guests}`,
    ].join('\n')

    setMessage(request)
    setCopied(false)
  }

  async function copyRequest() {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="booking" className="bg-[#f4f0e8] py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="max-w-xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-forest">Бронювання</p>
          <h2 className="font-serif text-4xl font-medium leading-tight text-wood-dark md:text-5xl">
            Заплануйте свій відпочинок у Карпатах
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-wood-dark/70">
            Залиште контакти та бажані дати. Ми перевіримо наявність вільних номерів і повернемося до вас із відповіддю.
          </p>
          <div className="mt-8 flex items-start gap-3 text-sm leading-relaxed text-wood-dark/65">
            <MessageCircle className="mt-0.5 size-5 shrink-0 text-forest" aria-hidden="true" />
            <p>Заявка відкриється як готове повідомлення для MessageCircle Direct. Вам залишиться скопіювати його та надіслати нам.</p>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-xl shadow-wood-dark/5 md:p-9">
          <form onSubmit={prepareRequest} className="flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium text-wood-dark">
                Ваше ім’я
                <input
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Як до вас звертатися?"
                  className="min-h-12 rounded-xl border border-wood-dark/15 px-4 outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/15"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-wood-dark">
                Номер телефону
                <input
                  required
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="+380..."
                  className="min-h-12 rounded-xl border border-wood-dark/15 px-4 outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/15"
                />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium text-wood-dark">
                <span className="flex items-center gap-2"><CalendarDays className="size-4 text-forest" /> Дата заїзду</span>
                <input
                  required
                  type="date"
                  value={checkIn}
                  onChange={(event) => setCheckIn(event.target.value)}
                  className="min-h-12 rounded-xl border border-wood-dark/15 px-4 outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/15"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-wood-dark">
                <span className="flex items-center gap-2"><CalendarDays className="size-4 text-forest" /> Дата виїзду</span>
                <input
                  required
                  type="date"
                  min={checkIn || undefined}
                  value={checkOut}
                  onChange={(event) => setCheckOut(event.target.value)}
                  className="min-h-12 rounded-xl border border-wood-dark/15 px-4 outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/15"
                />
              </label>
            </div>

            <label className="flex flex-col gap-2 text-sm font-medium text-wood-dark">
              <span className="flex items-center gap-2"><Users className="size-4 text-forest" /> Кількість гостей</span>
              <select
                value={guests}
                onChange={(event) => setGuests(event.target.value)}
                className="min-h-12 rounded-xl border border-wood-dark/15 bg-white px-4 outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/15"
              >
                {Array.from({ length: 10 }, (_, index) => String(index + 1)).map((count) => (
                  <option key={count} value={count}>{count}</option>
                ))}
              </select>
            </label>

            <button
              type="submit"
              className="mt-2 min-h-13 rounded-full bg-forest px-7 py-4 font-medium text-white transition hover:bg-wood-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              Підготувати заявку
            </button>
          </form>

          {message && (
            <div className="mt-6 rounded-2xl border border-forest/15 bg-[#f4f7f1] p-5">
              {message.startsWith('Дата') ? (
                <p role="alert" className="text-sm text-red-700">{message}</p>
              ) : (
                <>
                  <p className="font-medium text-wood-dark">Заявка готова</p>
                  <pre className="mt-3 whitespace-pre-wrap break-words rounded-xl bg-white p-4 text-sm leading-relaxed text-wood-dark/80">{message}</pre>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={copyRequest}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-forest px-5 py-3 text-sm font-medium text-forest transition hover:bg-forest/5"
                    >
                      {copied ? <Check className="size-4" /> : <Clipboard className="size-4" />}
                      {copied ? 'Скопійовано' : 'Скопіювати текст'}
                    </button>
                    <a
                      href={instagramDirect}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-medium text-white transition hover:bg-wood-dark"
                    >
                      <MessageCircle className="size-4" />
                      Відкрити MessageCircle Direct
                    </a>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-wood-dark/55">
                    Перевірте, що текст скопійовано, вставте його в чат і натисніть «Надіслати». Ми не зберігаємо введені дані на сайті.
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
