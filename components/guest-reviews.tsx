'use client'

import { ExternalLink, Star } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { SectionHeading } from './section-heading'

const bookingUrl = 'https://www.booking.com/hotel/ua/shale-green-land.uk.html'

const reviews = [
  {
    author: 'Yuliia',
    quote: 'Загалом нам все сподобалось, почували себе як удома. Дуже привітливий персонал, готові завжди допомогти. Гарні краєвиди навкруги.',
  },
  {
    author: 'Наталія',
    quote: 'Неймовірно доброзичливий господар та персонал) Затишне місце, в яке хочеться повернутися☺️',
  },
  {
    author: 'Mariia',
    quote: 'Неймовірний готель😍 Гарні види, тихо, привітний персонал. Дуже смачна кухня, і приємно здивували ціни. Рекомендуємо)',
  },
  {
    author: 'Ардасова',
    quote: 'Неймовірне місце сили. Отель куди хочеться повертатися знову. Тиша, неймовірні краєвиди навкруги та дуже привітний персонал.',
  },
  {
    author: 'Anastasija',
    quote: 'Неймовірно гарне сучасне місце, все продумано до деталей.',
  },
  {
    author: 'Kristina',
    quote: 'Якщо бажаєте відпочинок подалі від шуму, то це для вас. Дуже затишно та спокійно, саме те відчуття природи та Карпат.',
  },
  {
    author: 'David',
    quote: 'Responsive and open-minded host. Gorgeous view. Great facilities, furniture, kitchen and panoramic terraces.',
  },
  {
    author: 'Oleksandr',
    quote: 'This property is a true gem, not only for its breathtaking views but especially for the exceptional hospitality of the owner.',
  },
] as const

const copy = {
  uk: {
    eyebrow: 'Враження гостей',
    title: 'Відгуки наших гостей',
    intro: 'Досвід людей, які вже відпочивали у GREEN LAND. Публікуємо фрагменти справжніх відгуків із Booking.com.',
    rating: 'Оцінка гостей на Booking.com',
    source: 'Відгук на Booking.com',
    all: 'Читати всі відгуки на Booking.com',
    note: 'Цитати наведені мовою оригіналу. Дати публікації не відображаються у відкритій версії джерела.',
  },
  en: {
    eyebrow: 'Guest experiences',
    title: 'What our guests say',
    intro: 'Experiences shared by guests who have stayed at GREEN LAND. These are excerpts from genuine Booking.com reviews.',
    rating: 'Guest rating on Booking.com',
    source: 'Review on Booking.com',
    all: 'Read all reviews on Booking.com',
    note: 'Reviews are shown in their original language. Publication dates are not displayed in the publicly accessible source.',
  },
  ro: {
    eyebrow: 'Experiențele oaspeților',
    title: 'Ce spun oaspeții noștri',
    intro: 'Experiențele celor care s-au cazat deja la GREEN LAND. Acestea sunt fragmente din recenzii autentice de pe Booking.com.',
    rating: 'Evaluarea oaspeților pe Booking.com',
    source: 'Recenzie pe Booking.com',
    all: 'Citește toate recenziile pe Booking.com',
    note: 'Recenziile sunt afișate în limba originală. Datele publicării nu sunt disponibile în sursa publică.',
  },
  md: {
    eyebrow: 'Experiențele oaspeților',
    title: 'Ce spun oaspeții noștri',
    intro: 'Experiențele celor care s-au cazat deja la GREEN LAND. Acestea sunt fragmente din recenzii autentice de pe Booking.com.',
    rating: 'Evaluarea oaspeților pe Booking.com',
    source: 'Recenzie pe Booking.com',
    all: 'Citește toate recenziile pe Booking.com',
    note: 'Recenziile sunt afișate în limba originală. Datele publicării nu sunt disponibile în sursa publică.',
  },
  pl: {
    eyebrow: 'Opinie gości',
    title: 'Co mówią nasi goście',
    intro: 'Doświadczenia osób, które wypoczywały już w GREEN LAND. To fragmenty autentycznych opinii z Booking.com.',
    rating: 'Ocena gości na Booking.com',
    source: 'Opinia na Booking.com',
    all: 'Przeczytaj wszystkie opinie na Booking.com',
    note: 'Opinie są wyświetlane w oryginalnym języku. Daty publikacji nie są widoczne w publicznym źródle.',
  },
} as const

export function GuestReviews() {
  const { locale } = useLanguage()
  const content = copy[locale]

  return (
    <section id="reviews" className="bg-[#eee7da] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={content.eyebrow}
            title={content.title}
            text={content.intro}
          />
          <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-[#d9cbb6] bg-[#fbf8f2] px-6 py-4">
            <div className="text-4xl font-semibold tracking-tight text-wood-dark">9.8</div>
            <div>
              <div className="flex gap-0.5 text-[#b9823e]" aria-label="9.8 out of 10">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} className="size-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-1 max-w-36 text-xs leading-relaxed text-muted-foreground">{content.rating}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((review) => (
            <article
              key={review.author}
              className="flex min-h-56 flex-col rounded-2xl border border-[#e0d6c8] bg-[#fbf8f2] p-6 shadow-sm"
            >
              <div className="flex gap-1 text-[#b9823e]" aria-hidden="true">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} className="size-3.5 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 font-serif text-lg leading-relaxed text-wood-dark">
                “{review.quote}”
              </blockquote>
              <div className="mt-6 border-t border-border pt-4">
                <p className="font-semibold text-wood-dark">{review.author}</p>
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-forest"
                >
                  {content.source}
                  <ExternalLink className="size-3" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-9 flex flex-col items-center gap-3 text-center">
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-snow transition-colors hover:bg-wood-dark"
          >
            {content.all}
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
          <p className="max-w-2xl text-xs leading-relaxed text-muted-foreground">{content.note}</p>
        </div>
      </div>
    </section>
  )
}
