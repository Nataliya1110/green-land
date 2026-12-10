'use client'

import { Gift, Mountain, UtensilsCrossed, ArrowUpRight } from 'lucide-react'
import { useLanguage } from './language-provider'
import { SectionHeading } from './section-heading'

const copy = {
  uk: {
    eyebrow: 'Більше в GREEN LAND',
    title: 'Додаткові враження',
    text: 'Усе для особливого відпочинку — ресторан, ретрити та подарунки для близьких.',
    cards: [
      { title: 'Ресторан GREEN LAND', text: 'Карпатські смаки, сніданки та затишні вечері.', href: '/restaurant', cta: 'Переглянути меню' },
      { title: 'Ретрити та групи', text: 'Простір для практик, зустрічей і відновлення.', href: '/retreats', cta: 'Дізнатися більше' },
      { title: 'Подарункові сертифікати', text: 'Подаруйте відпочинок і теплі спогади в Карпатах.', href: '/gift-certificates', cta: 'Обрати сертифікат' },
    ],
  },
  en: {
    eyebrow: 'More at GREEN LAND',
    title: 'More ways to enjoy your stay',
    text: 'Make your time in the Carpathians special with our restaurant, retreats and thoughtful gifts.',
    cards: [
      { title: 'GREEN LAND Restaurant', text: 'Carpathian flavours, relaxed breakfasts and cosy dinners.', href: '/restaurant', cta: 'Explore the menu' },
      { title: 'Retreats & Groups', text: 'A welcoming space for practices, gatherings and restoration.', href: '/retreats', cta: 'Discover retreats' },
      { title: 'Gift Certificates', text: 'Give someone a stay and warm memories in the Carpathians.', href: '/gift-certificates', cta: 'Choose a certificate' },
    ],
  },
  ro: {
    eyebrow: 'Mai mult la GREEN LAND',
    title: 'Experiențe suplimentare',
    text: 'Completați sejurul în Carpați cu restaurantul, retreaturile și cadourile noastre.',
    cards: [
      { title: 'Restaurant GREEN LAND', text: 'Arome carpatice, mic dejunuri și cine confortabile.', href: '/restaurant', cta: 'Descoperiți meniul' },
      { title: 'Retreaturi și grupuri', text: 'Un spațiu primitor pentru practici, întâlniri și refacere.', href: '/retreats', cta: 'Aflați mai multe' },
      { title: 'Certificate cadou', text: 'Oferiți un sejur și amintiri frumoase în Carpați.', href: '/gift-certificates', cta: 'Alegeți un certificat' },
    ],
  },
  md: {
    eyebrow: 'Mai mult la GREEN LAND',
    title: 'Experiențe suplimentare',
    text: 'Completați sejurul în Carpați cu restaurantul, retreaturile și cadourile noastre.',
    cards: [
      { title: 'Restaurant GREEN LAND', text: 'Arome carpatice, mic dejunuri și cine confortabile.', href: '/restaurant', cta: 'Descoperiți meniul' },
      { title: 'Retreaturi și grupuri', text: 'Un spațiu primitor pentru practici, întâlniri și refacere.', href: '/retreats', cta: 'Aflați mai multe' },
      { title: 'Certificate cadou', text: 'Oferiți un sejur și amintiri frumoase în Carpați.', href: '/gift-certificates', cta: 'Alegeți un certificat' },
    ],
  },
  pl: {
    eyebrow: 'Więcej w GREEN LAND',
    title: 'Dodatkowe doświadczenia',
    text: 'Uczyń pobyt w Karpatach wyjątkowym dzięki restauracji, retreatom i prezentom.',
    cards: [
      { title: 'Restauracja GREEN LAND', text: 'Karpackie smaki, spokojne śniadania i przytulne kolacje.', href: '/restaurant', cta: 'Zobacz menu' },
      { title: 'Retreaty i grupy', text: 'Przyjazna przestrzeń do praktyk, spotkań i regeneracji.', href: '/retreats', cta: 'Poznaj ofertę' },
      { title: 'Vouchery prezentowe', text: 'Podaruj pobyt i ciepłe wspomnienia z Karpat.', href: '/gift-certificates', cta: 'Wybierz voucher' },
    ],
  },
} as const

const icons = [UtensilsCrossed, Mountain, Gift]

export function AdditionalExperiences() {
  const { locale } = useLanguage()
  const t = copy[locale]
  const prefix = locale === 'uk' ? '' : `/${locale}`

  return (
    <section className="bg-secondary py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} text={t.text} />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {t.cards.map((card, index) => {
            const Icon = icons[index]
            return (
              <a
                key={card.href}
                href={`${prefix}${card.href}`}
                className="group flex min-h-56 flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-forest/40 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-forest text-snow">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-wood-dark">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
                <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold text-forest">
                  {card.cta}
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
