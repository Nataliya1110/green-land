'use client'

import { useEffect, useState } from 'react'
import { Check, ExternalLink, Phone, Send, X } from 'lucide-react'
import { closeBookingModal, useBookingModal, type BookingFormatId } from '@/lib/booking'
import { conversionContent } from '@/lib/i18n-conversion'
import { contacts, links } from '@/lib/site'
import { bookingAdditionalServices, type AdditionalServiceId } from '@/lib/booking-services'
import { useLanguage } from './language-provider'


const dateLocales: Record<string, string> = {
  uk: 'uk-UA',
  en: 'en-GB',
  ro: 'ro-RO',
  md: 'ro-MD',
  pl: 'pl-PL',
}

function localDateValue() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function addDays(value: string, days: number) {
  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day + days))
  return date.toISOString().slice(0, 10)
}

function countNights(checkIn: string, checkOut: string) {
  const [inYear, inMonth, inDay] = checkIn.split('-').map(Number)
  const [outYear, outMonth, outDay] = checkOut.split('-').map(Number)
  const start = Date.UTC(inYear, inMonth - 1, inDay)
  const end = Date.UTC(outYear, outMonth - 1, outDay)
  return Math.round((end - start) / 86_400_000)
}

function formatBookingDate(value: string, locale: string) {
  const [year, month, day] = value.split('-').map(Number)
  return new Intl.DateTimeFormat(dateLocales[locale] ?? 'uk-UA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)))
}

const additionalServicesCopy: Record<string, { title: string; note: string; labels: Record<AdditionalServiceId, string> }> = {
  uk: { title: 'Додаткові послуги', note: 'Послуги є запитом на погодження з менеджером і не підтверджуються автоматично.', labels: { transfer: 'Трансфер', early_checkin: 'Ранній заїзд', late_checkout: 'Пізній виїзд', room_decoration: 'Прикрашання номера', welcome_dinner: 'Вечеря до приїзду', special_menu: 'Спеціальне меню' } },
  en: { title: 'Additional services', note: 'Services are requests for manager approval and are not confirmed automatically.', labels: { transfer: 'Transfer', early_checkin: 'Early check-in', late_checkout: 'Late check-out', room_decoration: 'Room decoration', welcome_dinner: 'Dinner on arrival', special_menu: 'Special menu' } },
  ro: { title: 'Servicii suplimentare', note: 'Serviciile sunt solicitări care necesită confirmarea managerului.', labels: { transfer: 'Transfer', early_checkin: 'Check-in devreme', late_checkout: 'Check-out târziu', room_decoration: 'Decorarea camerei', welcome_dinner: 'Cină la sosire', special_menu: 'Meniu special' } },
  md: { title: 'Servicii suplimentare', note: 'Serviciile sunt solicitări care necesită confirmarea managerului.', labels: { transfer: 'Transfer', early_checkin: 'Check-in devreme', late_checkout: 'Check-out târziu', room_decoration: 'Decorarea camerei', welcome_dinner: 'Cină la sosire', special_menu: 'Meniu special' } },
  pl: { title: 'Usługi dodatkowe', note: 'Usługi wymagają uzgodnienia z managerem i nie są potwierdzane automatycznie.', labels: { transfer: 'Transfer', early_checkin: 'Wcześniejsze zameldowanie', late_checkout: 'Późniejsze wymeldowanie', room_decoration: 'Dekoracja pokoju', welcome_dinner: 'Kolacja na przyjazd', special_menu: 'Menu specjalne' } },
}

const formatOrder: BookingFormatId[] = [
  'apartments-1-2',
  'rooms-1-4',
  'mansard-5-6',
  'apartments-3',
  'retreat',
]

export function BookingModal() {
  const { locale } = useLanguage()
  const copy = conversionContent[locale].bookingModal
  const { isOpen, presetFormat } = useBookingModal()

  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [format, setFormat] = useState<BookingFormatId>(presetFormat)
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const today = localDateValue()
  const nights = checkIn && checkOut ? countNights(checkIn, checkOut) : 0
  const [guests, setGuests] = useState('')
  const [additionalServices, setAdditionalServices] = useState<AdditionalServiceId[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setFormat(presetFormat)
  }, [presetFormat])

  useEffect(() => {
    if (!isOpen) return
    setError(null)
    setSubmitted(false)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeBookingModal()
      }
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!name.trim() || !contact.trim()) {
      setError(copy.validationError)
      return
    }
    if (
      (checkIn && !checkOut) ||
      (!checkIn && checkOut) ||
      (checkIn && checkOut && (checkIn < today || countNights(checkIn, checkOut) < 1))
    ) {
      setError(copy.dateRangeError)
      return
    }
    const dates = checkIn && checkOut
      ? `${formatBookingDate(checkIn, locale)} — ${formatBookingDate(checkOut, locale)} (${nights} ${copy.fields.nightsLabel})`
      : ''
    setError(null)
    setSubmitting(true)

    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          format,
          formatLabel: copy.formats[format],
          dates,
          guests: guests.trim(),
          additionalServices,
          locale,
        }),
      })
      if (!res.ok) {
        const result = await res.json().catch(() => null)
        setError(
          typeof result?.error === 'string'
            ? result.error
            : `${copy.submitError} (HTTP ${res.status})`,
        )
        return
      }
      setSubmitted(true)
    } catch {
      setError(copy.submitError)
    } finally {
      setSubmitting(false)
    }
  }

  const primaryPhone = contacts.phones[0]

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-wood-dark/75 p-4 backdrop-blur-sm"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeBookingModal()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-card p-6 text-foreground shadow-2xl ring-1 ring-border md:p-8"
      >
        <button
          type="button"
          onClick={closeBookingModal}
          aria-label={copy.closeAria}
          className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-secondary/80 text-wood-dark transition-colors hover:bg-secondary"
        >
          <X className="size-5" aria-hidden="true" />
        </button>

        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-forest">
          {copy.eyebrow}
        </p>
        <h2
          id="booking-modal-title"
          className="mt-2 pr-8 font-serif text-3xl font-medium leading-tight text-wood-dark"
        >
          {copy.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy.subtitle}</p>

        {submitted ? (
          <div className="mt-6 rounded-2xl border border-forest/25 bg-forest/10 p-5">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-forest text-snow">
                <Check className="size-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-serif text-xl font-semibold text-wood-dark">
                  {copy.successTitle}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">
                  {copy.successText}
                </p>
              </div>
            </div>

          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div aria-hidden="true" className="pointer-events-none absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
              <label htmlFor="booking-website">Website</label>
              <input id="booking-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <div>
              <label
                htmlFor="booking-name"
                className="block text-xs font-medium uppercase tracking-wider text-wood-dark"
              >
                {copy.fields.nameLabel}
              </label>
              <input
                id="booking-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={copy.fields.namePlaceholder}
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-forest"
              />
            </div>

            <div>
              <label
                htmlFor="booking-contact"
                className="block text-xs font-medium uppercase tracking-wider text-wood-dark"
              >
                {copy.fields.contactLabel}
              </label>
              <input
                id="booking-contact"
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder={copy.fields.contactPlaceholder}
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-forest"
              />
            </div>

            <div>
              <label
                htmlFor="booking-format"
                className="block text-xs font-medium uppercase tracking-wider text-wood-dark"
              >
                {copy.fields.formatLabel}
              </label>
              <select
                id="booking-format"
                value={format}
                onChange={(e) => setFormat(e.target.value as BookingFormatId)}
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-forest"
              >
                {formatOrder.map((id) => (
                  <option key={id} value={id}>
                    {copy.formats[id]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <p className="block text-xs font-medium uppercase tracking-wider text-wood-dark">
                {copy.fields.datesLabel}
              </p>
              <div className="mt-1.5 grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="booking-check-in" className="block text-xs text-muted-foreground">
                    {copy.fields.checkInLabel}
                  </label>
                  <input
                    id="booking-check-in"
                    type="date"
                    min={today}
                    value={checkIn}
                    onChange={(e) => {
                      const nextDate = e.target.value
                      setCheckIn(nextDate)
                      if (checkOut && nextDate && checkOut <= nextDate) setCheckOut('')
                    }}
                    className="mt-1 w-full min-w-0 rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-forest"
                  />
                </div>
                <div>
                  <label htmlFor="booking-check-out" className="block text-xs text-muted-foreground">
                    {copy.fields.checkOutLabel}
                  </label>
                  <input
                    id="booking-check-out"
                    type="date"
                    min={addDays(checkIn || today, 1)}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="mt-1 w-full min-w-0 rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-forest"
                  />
                </div>
              </div>
              {nights > 0 ? (
                <p className="mt-2 text-xs font-medium text-forest" aria-live="polite">
                  {copy.fields.nightsLabel}: {nights}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="booking-guests"
                className="block text-xs font-medium uppercase tracking-wider text-wood-dark"
              >
                {copy.fields.guestsLabel}
              </label>
              <input
                id="booking-guests"
                type="text"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                placeholder={copy.fields.guestsPlaceholder}
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-forest"
              />
            </div>

            {bookingAdditionalServices.some((service) => service.enabled) ? (
              <fieldset className="rounded-2xl border border-border bg-secondary/30 p-4">
                <legend className="px-1 text-xs font-semibold uppercase tracking-wider text-wood-dark">
                  {additionalServicesCopy[locale]?.title ?? additionalServicesCopy.uk.title}
                </legend>
                <div className="mt-2 grid gap-3 sm:grid-cols-2">
                  {bookingAdditionalServices.filter((service) => service.enabled).map((service) => {
                    const selected = additionalServices.includes(service.id)
                    const labels = additionalServicesCopy[locale]?.labels ?? additionalServicesCopy.uk.labels
                    return (
                      <label key={service.id} className="flex cursor-pointer items-center gap-2.5 text-sm text-foreground">
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={(event) => setAdditionalServices((current) =>
                            event.target.checked
                              ? [...current, service.id]
                              : current.filter((id) => id !== service.id),
                          )}
                          className="size-4 accent-forest"
                        />
                        <span>{labels[service.id]}</span>
                      </label>
                    )
                  })}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  {additionalServicesCopy[locale]?.note ?? additionalServicesCopy.uk.note}
                </p>
              </fieldset>
            ) : null}

            {error ? <p className="text-sm font-medium text-destructive">{error}</p> : null}

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-medium text-snow transition-colors hover:bg-wood-dark disabled:opacity-60"
            >
              <Send className="size-4" aria-hidden="true" />
              {submitting ? copy.submittingLabel : copy.submitLabel}
            </button>
          </form>
        )}

        <div className="mt-6 border-t border-border pt-5">
          <p className="text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {copy.orDivider}
          </p>
          <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
            <a
              href={links.instagramDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-2.5 text-xs font-medium text-wood-dark transition-colors hover:bg-secondary"
            >
              <ExternalLink className="size-3.5 shrink-0 text-forest" aria-hidden="true" />
              <span>{copy.altDirectButton}</span>
            </a>
            <a
              href={primaryPhone.href}
              className="flex items-center justify-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-2.5 text-xs font-medium text-wood-dark transition-colors hover:bg-secondary"
            >
              <Phone className="size-3.5 shrink-0 text-forest" aria-hidden="true" />
              <span>{copy.altPhoneButton}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
