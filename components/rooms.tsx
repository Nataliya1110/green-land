'use client'

import Image from 'next/image'
import { useState } from 'react'
import {
  ArrowUpRight,
  Bath,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Info,
  Sparkles,
  Sunrise,
  Trees,
  Users,
  Utensils,
} from 'lucide-react'
import { openBookingModal } from '@/lib/booking'
import { conversionContent } from '@/lib/i18n-conversion'
import { useLanguage } from './language-provider'
import { SectionHeading } from './section-heading'
import { LazyVideo } from './lazy-video'

const promoVideoSrc = '/assets/aistudio/ig_highlight_story_001_video_1939f958.mp4'

const fotoUrl = (folder: string, filename: string) =>
  `https://raw.githubusercontent.com/Nataliya1110/FOTO/main/${encodeURIComponent(folder)}/${encodeURIComponent(filename)}`

const roomPhotoSets: Record<string, string[]> = {
  'apartments-1-2': [
    fotoUrl('Апартамент 1', '525850967.jpg'),
    fotoUrl('Апартамент 1', '525850986.jpg'),
    fotoUrl('Апартамент 1', '642696742.jpg'),
    fotoUrl('Апартамент 1', '671641386.jpg'),
    fotoUrl('Апартамент 2', '525851179.jpg'),
    fotoUrl('Апартамент 2', '525851232.jpg'),
    fotoUrl('Апартамент 2', '525851334.jpg'),
    fotoUrl('Апартамент 2', '525851457.jpg'),
  ],
  'apartments-3': [
    fotoUrl('Апартамент 3', '576098636.jpg'),
    fotoUrl('Апартамент 3', '576098665.jpg'),
    fotoUrl('Апартамент 3', '576098686.jpg'),
    fotoUrl('Апартамент 3', '576098718.jpg'),
    fotoUrl('Апартамент 3', '576098756.jpg'),
    fotoUrl('Апартамент 3', '576098778.jpg'),
    fotoUrl('Апартамент 3', '576098786.jpg'),
    fotoUrl('Апартамент 3', '576098794.jpg'),
    fotoUrl('Апартамент 3', '576100966.jpg'),
  ],
  'rooms-1-4': [
    fotoUrl('Номера 1 2 3 4', '525851112.jpg'),
    fotoUrl('Номера 1 2 3 4', '525851227.jpg'),
    fotoUrl('Номера 1 2 3 4', '525851236.jpg'),
    fotoUrl('Номера 1 2 3 4', '525851262.jpg'),
    fotoUrl('Номера 1 2 3 4', '525851344.jpg'),
    fotoUrl('Номера 1 2 3 4', '642684644.jpg'),
    fotoUrl('Номера 1 2 3 4', '642690941.jpg'),
    fotoUrl('Номера 1 2 3 4', '671625018.jpg'),
  ],
  'mansard-5-6': [
    fotoUrl('Номер 5', '576474913.jpg'),
    fotoUrl('Номер 5', '576474924.jpg'),
    fotoUrl('Номер 5', '576474938.jpg'),
    fotoUrl('Номер 5', '576475042.jpg'),
    fotoUrl('Номер 6', '576509119.jpg'),
    fotoUrl('Номер 6', '576509162.jpg'),
    fotoUrl('Номер 6', '576509193.jpg'),
    fotoUrl('Номер 6', '576509236.jpg'),
  ],
}


const finderCopy = {
  uk: { eyebrow: 'Підбір проживання', title: 'Підберіть проживання під вашу подорож', text: 'Вкажіть склад гостей і бажані дати — покажемо формати, що відповідають кількості людей. Вільні дати підтверджує менеджер.', adults: 'Дорослі', children: 'Діти', arrival: 'Заїзд', departure: 'Виїзд', guests: 'гостей', suitable: 'Підходить для вашої компанії', choose: 'Обрати цей варіант', unavailable: 'Для такої кількості гостей немає відповідного формату. Зменште кількість гостей або надішліть запит менеджеру.', dateError: 'Дата виїзду має бути пізніше за дату заїзду.', capacity: 'До' },
  en: { eyebrow: 'Find your stay', title: 'Find the right stay for your trip', text: 'Choose your group size and preferred dates to see suitable accommodation types. Availability is confirmed by our manager.', adults: 'Adults', children: 'Children', arrival: 'Check-in', departure: 'Check-out', guests: 'guests', suitable: 'Suitable for your group', choose: 'Choose this option', unavailable: 'There is no suitable accommodation for this group size. Reduce the number of guests or contact our manager.', dateError: 'Check-out must be later than check-in.', capacity: 'Up to' },
  ro: { eyebrow: 'Alege cazarea', title: 'Găsiți cazarea potrivită pentru călătoria dvs.', text: 'Alegeți numărul de persoane și datele dorite. Disponibilitatea este confirmată de manager.', adults: 'Adulți', children: 'Copii', arrival: 'Check-in', departure: 'Check-out', guests: 'persoane', suitable: 'Potrivit pentru grupul dvs.', choose: 'Alegeți această opțiune', unavailable: 'Nu există o opțiune potrivită pentru acest grup. Reduceți numărul de persoane sau contactați managerul.', dateError: 'Data plecării trebuie să fie după data sosirii.', capacity: 'Până la' },
  md: { eyebrow: 'Alege cazarea', title: 'Găsiți cazarea potrivită pentru călătoria dvs.', text: 'Alegeți numărul de persoane și datele dorite. Disponibilitatea este confirmată de manager.', adults: 'Adulți', children: 'Copii', arrival: 'Check-in', departure: 'Check-out', guests: 'persoane', suitable: 'Potrivit pentru grupul dvs.', choose: 'Alegeți această opțiune', unavailable: 'Nu există o opțiune potrivită pentru acest grup. Reduceți numărul de persoane sau contactați managerul.', dateError: 'Data plecării trebuie să fie după data sosirii.', capacity: 'Până la' },
  pl: { eyebrow: 'Dobierz nocleg', title: 'Dobierz nocleg do swojej podróży', text: 'Wybierz liczbę osób i preferowane daty. Dostępność potwierdza manager.', adults: 'Dorośli', children: 'Dzieci', arrival: 'Przyjazd', departure: 'Wyjazd', guests: 'gości', suitable: 'Odpowiedni dla Twojej grupy', choose: 'Wybierz tę opcję', unavailable: 'Brak odpowiedniego wariantu dla tej liczby osób. Zmniejsz liczbę gości lub skontaktuj się z managerem.', dateError: 'Data wyjazdu musi być późniejsza niż data przyjazdu.', capacity: 'Do' },
} as const

const roomCapacities: Record<string, number> = {
  'apartments-1-2': 6,
  'rooms-1-4': 2,
  'mansard-5-6': 4,
  'apartments-3': 4,
}

function localDateValue(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function displayDate(value: string, locale: string) {
  if (!value) return ''
  const [year, month, day] = value.split('-').map(Number)
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(year, month - 1, day))
}

const defaultFeatureIcons = [Users, Utensils, Sunrise, Bath]
const mansardFeatureIcons = [Users, Sparkles, Trees, Coffee]

export function Rooms() {
  const { locale, t } = useLanguage()
  const rooms = conversionContent[locale].rooms
  const [activePhotoByRoom, setActivePhotoByRoom] = useState<Record<string, number>>({})
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [arrival, setArrival] = useState('')
  const [departure, setDeparture] = useState('')
  const [dateError, setDateError] = useState(false)
  const finder = finderCopy[locale as keyof typeof finderCopy] ?? finderCopy.uk
  const totalGuests = adults + children
  const dateRange = arrival && departure && departure > arrival
    ? `${displayDate(arrival, locale)} – ${displayDate(departure, locale)}`
    : arrival || departure
      ? [arrival && displayDate(arrival, locale), departure && displayDate(departure, locale)].filter(Boolean).join(' – ')
      : ''
  const suitableRooms = rooms.items.filter((room) => totalGuests <= roomCapacities[room.id])
  const today = localDateValue(new Date())

  return (
    <section id="rooms" className="bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow={rooms.eyebrow} title={rooms.title} text={rooms.text} />
          <button
            type="button"
            onClick={() => openBookingModal()}
            className="cursor-pointer self-start rounded-full bg-forest px-7 py-3.5 font-medium text-snow transition-colors hover:bg-wood-dark md:self-auto"
          >
            {t.rooms.cta}
          </button>
        </div>


        <section aria-labelledby="stay-finder-title" className="mt-10 rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-forest">{finder.eyebrow}</p>
          <div className="mt-2 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <h3 id="stay-finder-title" className="font-serif text-2xl font-semibold text-wood-dark md:text-3xl">{finder.title}</h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">{finder.text}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <label className="text-xs font-medium text-wood-dark">
                {finder.adults}
                <input type="number" min={1} max={20} value={adults} onChange={(event) => setAdults(Math.max(1, Math.min(20, Number(event.target.value) || 1)))} className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2.5 text-base text-foreground outline-none focus:border-forest" />
              </label>
              <label className="text-xs font-medium text-wood-dark">
                {finder.children}
                <input type="number" min={0} max={20} value={children} onChange={(event) => setChildren(Math.max(0, Math.min(20, Number(event.target.value) || 0)))} className="mt-1.5 w-full rounded-xl border border-border bg-background px-3 py-2.5 text-base text-foreground outline-none focus:border-forest" />
              </label>
              <label className="text-xs font-medium text-wood-dark">
                {finder.arrival}
                <input type="date" min={today} value={arrival} onChange={(event) => { setArrival(event.target.value); setDateError(Boolean(departure && event.target.value && departure <= event.target.value)) }} className="mt-1.5 w-full min-w-0 rounded-xl border border-border bg-background px-2 py-2.5 text-sm text-foreground outline-none focus:border-forest" />
              </label>
              <label className="text-xs font-medium text-wood-dark">
                {finder.departure}
                <input type="date" min={arrival || today} value={departure} onChange={(event) => { setDeparture(event.target.value); setDateError(Boolean(arrival && event.target.value && event.target.value <= arrival)) }} className="mt-1.5 w-full min-w-0 rounded-xl border border-border bg-background px-2 py-2.5 text-sm text-foreground outline-none focus:border-forest" />
              </label>
            </div>
          </div>
          {dateError ? <p role="alert" className="mt-3 text-sm font-medium text-destructive">{finder.dateError}</p> : null}
          <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <Users className="size-4 text-forest" aria-hidden="true" />
            <span>{totalGuests} {finder.guests}</span>
            {dateRange ? <span className="rounded-full bg-secondary px-3 py-1">{dateRange}</span> : null}
          </div>
          {suitableRooms.length > 0 && totalGuests <= 6 ? (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {suitableRooms.map((room) => {
                const photo = roomPhotoSets[room.id]?.[0] ?? room.image
                return (
                  <article key={room.id} className="flex min-w-0 gap-4 rounded-2xl border border-border bg-background p-3">
                    <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-secondary sm:h-32 sm:w-36">
                      <Image src={photo} alt={room.alt} fill unoptimized sizes="144px" className="object-cover" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-forest">{finder.suitable}</p>
                      <h4 className="mt-1 font-serif text-base font-semibold leading-snug text-wood-dark">{room.title}</h4>
                      <p className="mt-1 text-xs text-muted-foreground">{finder.capacity} {roomCapacities[room.id]} {finder.guests}</p>
                      <p className="mt-1 text-sm font-semibold text-wood-dark">{room.price}</p>
                      <button type="button" disabled={dateError} onClick={() => openBookingModal(room.id, { dates: dateRange, guests: `${adults} ${finder.adults.toLowerCase()}, ${children} ${finder.children.toLowerCase()}` })} className="mt-3 self-start rounded-full bg-forest px-4 py-2 text-xs font-medium text-snow transition-colors hover:bg-wood-dark disabled:cursor-not-allowed disabled:opacity-50">
                        {finder.choose}
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            <p className="mt-5 rounded-xl bg-secondary p-4 text-sm leading-relaxed text-muted-foreground">{finder.unavailable}</p>
          )}
        </section>

        <ul className="mt-14 grid gap-8 lg:grid-cols-2">
          {rooms.items.map((room) => {
            const icons = room.id === 'mansard-5-6' ? mansardFeatureIcons : defaultFeatureIcons
            const photos = roomPhotoSets[room.id] ?? [room.image]
            const activePhoto = activePhotoByRoom[room.id] ?? 0
            const changePhoto = (direction: number) => {
              setActivePhotoByRoom((current) => ({
                ...current,
                [room.id]: (activePhoto + direction + photos.length) % photos.length,
              }))
            }

            return (
              <li
                key={room.id}
                className="group flex flex-col overflow-hidden rounded-2xl bg-card shadow-sm"
              >
                <div className="relative aspect-[16/11] overflow-hidden bg-wood-dark">
                  <Image
                    src={photos[activePhoto]}
                    alt={room.alt}
                    fill
                    unoptimized
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                  {photos.length > 1 ? (
                    <>
                      <button
                        type="button"
                        onClick={() => changePhoto(-1)}
                        aria-label="Попереднє фото"
                        className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
                      >
                        <ChevronLeft className="size-5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => changePhoto(1)}
                        aria-label="Наступне фото"
                        className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
                      >
                        <ChevronRight className="size-5" aria-hidden="true" />
                      </button>
                      <span className="absolute bottom-3 right-3 rounded-full bg-black/55 px-3 py-1 text-xs font-medium tabular-nums text-white backdrop-blur-sm">
                        {activePhoto + 1} / {photos.length}
                      </span>
                    </>
                  ) : null}
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <div>
                    <span className="inline-block rounded-md bg-forest/10 px-3 py-1 text-xs font-semibold tracking-wide text-forest">
                      {room.badge}
                    </span>
                    <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug text-wood-dark">
                      {room.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{room.text}</p>
                  </div>

                  <ul className="mt-5 flex flex-col gap-2.5 text-sm text-foreground">
                    {room.features.map((feature, idx) => {
                      const Icon = icons[idx]
                      return (
                        <li key={feature} className="flex items-start gap-2.5">
                          <Icon className="mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true" />
                          <span className="leading-snug">{feature}</span>
                        </li>
                      )
                    })}
                  </ul>

                  <div className="mt-auto pt-6">
                    <div className="flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <p className="font-serif text-xl font-semibold text-wood-dark">
                        {room.price}
                      </p>
                      <button
                        type="button"
                        onClick={() => openBookingModal(room.id)}
                        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-snow transition-colors hover:bg-wood-dark"
                      >
                        {room.cta}
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        <div className="mt-10 rounded-2xl border border-border bg-card p-6 md:p-8">
          <div className="flex items-center gap-2.5 text-forest">
            <Info className="size-5 shrink-0" aria-hidden="true" />
            <h3 className="font-serif text-2xl font-semibold text-wood-dark">
              {rooms.usefulInfoTitle}
            </h3>
          </div>
          <dl className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {rooms.usefulInfoItems.map((item) => (
              <div key={item.label} className="border-l-2 border-forest/35 pl-3.5">
                <dt className="text-sm font-semibold text-wood-dark">{item.label}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-12 grid items-center gap-8 rounded-3xl bg-wood-dark p-6 text-snow md:grid-cols-[240px_1fr] md:p-8 lg:grid-cols-[260px_1fr] lg:gap-12">
          <div className="relative mx-auto aspect-[9/16] w-full max-w-[260px] overflow-hidden rounded-2xl bg-black/40">
            <LazyVideo
              src={promoVideoSrc}
              autoPlay
              muted
              loop
              playsInline
              aria-label={t.rooms.promoVideoAria}
              className="size-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#a8cc5c]">
              {t.rooms.promoEyebrow}
            </p>
            <h3 className="mt-3 font-serif text-3xl font-medium leading-tight text-snow md:text-4xl">
              {t.rooms.promoTitle}
            </h3>
            <p className="mt-4 max-w-xl leading-relaxed text-snow/80">
              {t.rooms.promoText}
            </p>
            <ul className="mt-6 grid gap-3 text-sm text-snow/90 sm:grid-cols-3">
              {t.rooms.promoHighlights.map((item) => (
                <li key={item} className="border-l-2 border-[#a8cc5c] pl-3 leading-snug">
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => openBookingModal('apartments-1-2')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-snow px-7 py-3.5 text-sm font-medium text-wood-dark transition-colors hover:bg-[#e7dccb]"
              >
                {rooms.promoCta}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
