'use client'

import { useState, type FormEvent } from 'react'
import { CalendarDays, CheckCircle2, Users } from 'lucide-react'

type BookingStatus = 'idle' | 'sending' | 'success' | 'error'

export function Booking() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const [status, setStatus] = useState<BookingStatus>('idle')
  const [message, setMessage] = useState('')

  async function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')

    if (checkOut <= checkIn) {
      setStatus('error')
      setMessage('Дата виїзду має бути пізніше за дату заїзду.')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, checkIn, checkOut, guests: Number(guests) }),
      })
      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Не вдалося надіслати заявку. Спробуйте ще раз.')
      }

      setStatus('success')
      setMessage('Дякуємо! Вашу заявку отримано. Ми перевіримо наявність вільних місць і зв’яжемося з вами.')
      setName('')
      setPhone('')
      setCheckIn('')
      setCheckOut('')
      setGuests('2')
    } catch (error) {
      setStatus('error')
      setMessage(error instanceof Error ? error.message : 'Сталася помилка. Спробуйте ще раз.')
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
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-forest" aria-hidden="true" />
            <p>Після надсилання заявки адміністратор отримає сповіщення у Telegram. Гостю не потрібно писати в Instagram.</p>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-xl shadow-wood-dark/5 md:p-9">
          <form onSubmit={submitRequest} className="flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium text-wood-dark">
                Ваше ім’я
                <input required autoComplete="name" maxLength={100} value={name} onChange={(event) => setName(event.target.value)} placeholder="Як до вас звертатися?" className="min-h-12 rounded-xl border border-wood-dark/15 px-4 outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/15" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-wood-dark">
                Номер телефону
                <input required type="tel" autoComplete="tel" inputMode="tel" maxLength={30} value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+380..." className="min-h-12 rounded-xl border border-wood-dark/15 px-4 outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/15" />
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium text-wood-dark">
                <span className="flex items-center gap-2"><CalendarDays className="size-4 text-forest" /> Дата заїзду</span>
                <input required type="date" value={checkIn} onChange={(event) => setCheckIn(event.target.value)} className="min-h-12 rounded-xl border border-wood-dark/15 px-4 outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/15" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-wood-dark">
                <span className="flex items-center gap-2"><CalendarDays className="size-4 text-forest" /> Дата виїзду</span>
                <input required type="date" min={checkIn || undefined} value={checkOut} onChange={(event) => setCheckOut(event.target.value)} className="min-h-12 rounded-xl border border-wood-dark/15 px-4 outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/15" />
              </label>
            </div>

            <label className="flex flex-col gap-2 text-sm font-medium text-wood-dark">
              <span className="flex items-center gap-2"><Users className="size-4 text-forest" /> Кількість гостей</span>
              <select value={guests} onChange={(event) => setGuests(event.target.value)} className="min-h-12 rounded-xl border border-wood-dark/15 bg-white px-4 outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/15">
                {Array.from({ length: 10 }, (_, index) => String(index + 1)).map((count) => <option key={count} value={count}>{count}</option>)}
              </select>
            </label>

            <button type="submit" disabled={status === 'sending'} className="mt-2 min-h-13 rounded-full bg-forest px-7 py-4 font-medium text-white transition hover:bg-wood-dark disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest">
              {status === 'sending' ? 'Надсилаємо заявку…' : 'Надіслати заявку'}
            </button>
          </form>

          {message && (
            <div role={status === 'error' ? 'alert' : 'status'} className={`mt-6 rounded-2xl border p-5 ${status === 'success' ? 'border-forest/15 bg-[#f4f7f1]' : 'border-red-200 bg-red-50'}`}>
              <p className="text-sm leading-relaxed text-wood-dark">{message}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
