'use client'

import { useState } from 'react'
import { ArrowUpRight, Camera, House, Mountain, Play, UtensilsCrossed } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { SectionHeading } from './section-heading'
import { LazyVideo } from './lazy-video'

const copy = {
  uk: {
    eyebrow: 'Огляд території',
    title: 'GREEN LAND з висоти пташиного польоту',
    text: 'Перегляньте відеоогляд і відкрийте потрібні розділи комплексу. Точні точки на схемі додамо після звірки їхнього розташування з відео.',
    video: 'Відеоогляд території GREEN LAND',
    choose: 'Оберіть, що хочете побачити',
    items: [
      { title: 'Шале та номери', text: 'Варіанти проживання та фотографії номерів.', href: '#rooms', cta: 'Переглянути проживання' },
      { title: 'Ресторан', text: 'Простір ресторану та меню для гостей.', href: '#restaurant', cta: 'Перейти до ресторану' },
      { title: 'Простір для ретритів', text: 'Зала та формати групового відпочинку.', href: '#retreats', cta: 'Дізнатися про ретрити' },
      { title: 'Фото та атмосфера', text: 'Більше кадрів і відео з GREEN LAND.', href: '#gallery', cta: 'Відкрити галерею' },
    ],
    link: 'Оглянути',
  },
  en: {
    eyebrow: 'Explore the grounds',
    title: 'GREEN LAND from above',
    text: 'Watch the video tour and open the relevant areas of the property. Exact map pins will be added after verifying their positions against the footage.',
    video: 'Aerial video tour of GREEN LAND',
    choose: 'Choose what you would like to explore',
    items: [
      { title: 'Chalets & rooms', text: 'Accommodation options and room photos.', href: '#rooms', cta: 'Explore accommodation' },
      { title: 'Restaurant', text: 'Restaurant space and guest dining.', href: '#restaurant', cta: 'Visit restaurant section' },
      { title: 'Retreat space', text: 'The hall and group retreat formats.', href: '#retreats', cta: 'Explore retreats' },
      { title: 'Photos & atmosphere', text: 'More photos and videos of GREEN LAND.', href: '#gallery', cta: 'Open gallery' },
    ],
    link: 'Explore',
  },
  ro: {
    eyebrow: 'Descoperiți proprietatea',
    title: 'GREEN LAND văzut de sus',
    text: 'Urmăriți prezentarea video și deschideți secțiunile complexului. Marcajele exacte pe hartă vor fi adăugate după verificarea pozițiilor în filmare.',
    video: 'Prezentare video aeriană GREEN LAND',
    choose: 'Alegeți ce doriți să descoperiți',
    items: [
      { title: 'Cabane și camere', text: 'Opțiuni de cazare și fotografii.', href: '#rooms', cta: 'Descoperiți cazarea' },
      { title: 'Restaurant', text: 'Restaurantul și mesele pentru oaspeți.', href: '#restaurant', cta: 'Secțiunea restaurant' },
      { title: 'Spațiu pentru retreat', text: 'Sala și formatele de grup.', href: '#retreats', cta: 'Descoperiți retreaturile' },
      { title: 'Fotografii și atmosferă', text: 'Mai multe imagini și videoclipuri.', href: '#gallery', cta: 'Deschideți galeria' },
    ],
    link: 'Descoperiți',
  },
  md: {
    eyebrow: 'Descoperiți proprietatea',
    title: 'GREEN LAND văzut de sus',
    text: 'Urmăriți prezentarea video și deschideți secțiunile complexului. Marcajele exacte pe hartă vor fi adăugate după verificarea pozițiilor în filmare.',
    video: 'Prezentare video aeriană GREEN LAND',
    choose: 'Alegeți ce doriți să descoperiți',
    items: [
      { title: 'Cabane și camere', text: 'Opțiuni de cazare și fotografii.', href: '#rooms', cta: 'Descoperiți cazarea' },
      { title: 'Restaurant', text: 'Restaurantul și mesele pentru oaspeți.', href: '#restaurant', cta: 'Secțiunea restaurant' },
      { title: 'Spațiu pentru retreat', text: 'Sala și formatele de grup.', href: '#retreats', cta: 'Descoperiți retreaturile' },
      { title: 'Fotografii și atmosferă', text: 'Mai multe imagini și videoclipuri.', href: '#gallery', cta: 'Deschideți galeria' },
    ],
    link: 'Descoperiți',
  },
  pl: {
    eyebrow: 'Poznaj teren',
    title: 'GREEN LAND z lotu ptaka',
    text: 'Obejrzyj film i przejdź do wybranych części obiektu. Dokładne punkty na mapie dodamy po sprawdzeniu ich położenia na nagraniu.',
    video: 'Filmowy przegląd GREEN LAND z lotu ptaka',
    choose: 'Wybierz, co chcesz zobaczyć',
    items: [
      { title: 'Domki i pokoje', text: 'Opcje zakwaterowania i zdjęcia pokoi.', href: '#rooms', cta: 'Zobacz zakwaterowanie' },
      { title: 'Restauracja', text: 'Restauracja i posiłki dla gości.', href: '#restaurant', cta: 'Przejdź do restauracji' },
      { title: 'Przestrzeń retreatowa', text: 'Sala i formaty pobytów grupowych.', href: '#retreats', cta: 'Poznaj retreaty' },
      { title: 'Zdjęcia i atmosfera', text: 'Więcej zdjęć i filmów GREEN LAND.', href: '#gallery', cta: 'Otwórz galerię' },
    ],
    link: 'Zobacz',
  },
} as const

const icons = [House, UtensilsCrossed, Mountain, Camera]

export function TerritoryTour() {
  const { locale } = useLanguage()
  const t = copy[locale]
  const [active, setActive] = useState(0)
  const ActiveIcon = icons[active]

  return (
    <section id="territory" className="bg-[#2f3e32] py-24 text-[#f7f5f0] md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} text={t.text} light />
        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <div className="flex justify-center overflow-hidden rounded-2xl border border-white/15 bg-black p-3 lg:col-span-3 md:p-5">
            <div className="relative aspect-[9/16] w-full max-w-[420px] overflow-hidden rounded-xl bg-black">
              <LazyVideo
                className="absolute left-1/2 top-1/2 h-[56.25%] w-[177.78%] max-w-none -translate-x-1/2 -translate-y-1/2 -rotate-90 object-cover"
                src="/media/ig_green_land_bukovel_DDR8cV1oWAI_001_video.mp4"
                controls
                playsInline
                aria-label={t.video}
              />
            </div>
            <div className="flex items-center gap-3 px-5 py-4 text-sm text-white/75">
              <Play className="size-4 shrink-0 text-[#a8cc5c]" aria-hidden="true" />
              <span>{t.video}</span>
            </div>
          </div>
          <div className="lg:col-span-2">
            <p className="mb-4 text-sm text-white/70">{t.choose}</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {t.items.map((item, index) => {
                const Icon = icons[index]
                const selected = active === index
                return (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-pressed={selected}
                    className={`flex w-full items-start gap-4 rounded-xl border p-4 text-left transition-colors ${selected ? 'border-[#a8cc5c] bg-white/10' : 'border-white/15 bg-white/[0.03] hover:bg-white/[0.08]'}`}
                  >
                    <span className="mt-0.5 rounded-lg bg-white/10 p-2 text-[#a8cc5c]">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-medium text-white">{item.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-white/65">{item.text}</span>
                    </span>
                  </button>
                )
              })}
            </div>
            <div className="mt-5 rounded-xl border border-[#a8cc5c]/40 bg-black/15 p-5">
              <div className="flex items-center gap-2 text-[#c4dc8a]">
                <ActiveIcon className="size-4" aria-hidden="true" />
                <span className="text-sm font-semibold">{t.items[active].title}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{t.items[active].text}</p>
              <a href={t.items[active].href} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#c4dc8a]">
                {t.items[active].cta}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
