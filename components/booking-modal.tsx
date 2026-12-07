'use client'

import { useEffect, useState } from 'react'
import { Check, ExternalLink, Phone, Send, X } from 'lucide-react'
import { closeBookingModal, useBookingModal, type BookingFormatId } from '@/lib/booking'
import { conversionContent } from '@/lib/i18n-conversion'
import { contacts, links } from '@/lib/site'
import { useLanguage } from './language-provider'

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
  const { isOpen, presetFormat, prefill } = useBookingModal()

  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [format, setFormat] = useState<BookingFormatId>(presetFormat)
  const [dates, setDates] = useState('')
  const [guests, setGuests] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setFormat(presetFormat)
    if (prefill) {
      setDates(prefill.dates ?? '')
      setGuests(prefill.guests ?? '')
    }
  }, [presetFormat, prefill])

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
          dates: dates.trim(),
          guests: guests.trim(),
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

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-dates"
                  className="block text-xs font-medium uppercase tracking-wider text-wood-dark"
                >
                  {copy.fields.datesLabel}
                </label>
                <input
                  id="booking-dates"
                  type="text"
                  value={dates}
                  onChange={(e) => setDates(e.target.value)}
                  placeholder={copy.fields.datesPlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-forest"
                />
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
            </div>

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
