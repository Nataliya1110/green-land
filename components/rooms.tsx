'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Bath,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Info,
  Maximize2,
  PawPrint,
  Sparkles,
  Sunrise,
  Trees,
  Users,
  Utensils,
  X,
} from 'lucide-react'
import { openBookingModal } from '@/lib/booking'
import { conversionContent } from '@/lib/i18n-conversion'
import { useLanguage } from './language-provider'
import { SectionHeading } from './section-heading'
import { LazyVideo } from './lazy-video'

const promoVideoSrc = '/assets/aistudio/ig_highlight_story_001_video_1939f958.mp4'

const fotoUrl = (folder: string, filename: string) =>
  `/media/rooms/${encodeURIComponent(folder)}/${encodeURIComponent(filename)}`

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

const defaultFeatureIcons = [Users, Utensils, Sunrise, Bath]
const mansardFeatureIcons = [Users, Sparkles, Trees, Coffee]

export function Rooms() {
  const { locale, t } = useLanguage()
  const rooms = conversionContent[locale].rooms
  const [activePhotoByRoom, setActivePhotoByRoom] = useState<Record<string, number>>({})
  const [lightbox, setLightbox] = useState<{
    photos: string[]
    index: number
    title: string
    alt: string
  } | null>(null)
  const touchStartX = useRef<number | null>(null)

  useEffect(() => {
    if (!lightbox) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(null)
      if (event.key === 'ArrowLeft') {
        setLightbox((current) =>
          current
            ? { ...current, index: (current.index - 1 + current.photos.length) % current.photos.length }
            : null,
        )
      }
      if (event.key === 'ArrowRight') {
        setLightbox((current) =>
          current
            ? { ...current, index: (current.index + 1) % current.photos.length }
            : null,
        )
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [lightbox])

  const changeLightboxPhoto = (direction: number) => {
    setLightbox((current) =>
      current
        ? { ...current, index: (current.index + direction + current.photos.length) % current.photos.length }
        : null,
    )
  }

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
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({ photos, index: activePhoto, title: room.title, alt: room.alt })
                    }
                    aria-label={`Відкрити фотогалерею: ${room.title}`}
                    className="absolute inset-0 z-0 cursor-zoom-in"
                  >
                    <Image
                      src={photos[activePhoto]}
                      alt={room.alt}
                      fill
                      sizes="(min-width: 1024px) 46vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </button>
                  <span className="absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                    <Maximize2 className="size-3.5" aria-hidden="true" />
                    Переглянути фото
                  </span>
                  {photos.length > 1 ? (
                    <>
                      <button
                        type="button"
                        onClick={() => changePhoto(-1)}
                        aria-label="Попереднє фото"
                        className="absolute left-3 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
                      >
                        <ChevronLeft className="size-5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => changePhoto(1)}
                        aria-label="Наступне фото"
                        className="absolute right-3 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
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

                  {room.id === 'apartments-1-2' || room.id === 'apartments-3' || room.id === 'rooms-1-4' || room.id === 'mansard-5-6' ? (
                    <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-forest/5 px-3.5 py-3 text-sm text-wood-dark">
                      <PawPrint className="mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true" />
                      <p className="leading-relaxed">
                        {room.id === 'apartments-1-2' || room.id === 'apartments-3'
                          ? ({ uk: 'Ми pet-friendly: раді бачити вас в апартаментах разом із домашніми улюбленцями.', en: 'We are pet-friendly: you are welcome to stay in our apartments with your pets.', ro: 'Suntem pet-friendly: vă așteptăm cu drag în apartamente alături de animalele de companie.', md: 'Suntem pet-friendly: vă așteptăm cu drag în apartamente alături de animalele de companie.', pl: 'Jesteśmy pet-friendly: zapraszamy do apartamentów razem z Waszymi pupilami.' }[locale])
                          : ({ uk: 'Проживання з домашніми улюбленцями можливе за попереднім погодженням.', en: 'Pets are welcome in the rooms by prior arrangement.', ro: 'Cazarea cu animale de companie este posibilă cu acordul prealabil al administrației.', md: 'Cazarea cu animale de companie este posibilă cu acordul prealabil al administrației.', pl: 'Pobyt ze zwierzętami w pokojach jest możliwy po wcześniejszym uzgodnieniu.' }[locale])}
                      </p>
                    </div>
                  ) : null}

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
                        {({
                          uk: 'Дізнатись вільну дату та актуальну ціну',
                          en: 'Check available dates and current price',
                          ro: 'Află datele disponibile și prețul actual',
                          md: 'Află datele disponibile și prețul actual',
                          pl: 'Sprawdź dostępne terminy i aktualną cenę',
                        }[locale])}
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        {lightbox ? (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`Фотогалерея: ${lightbox.title}`}
            onTouchStart={(event) => {
              touchStartX.current = event.changedTouches[0]?.clientX ?? null
            }}
            onTouchEnd={(event) => {
              const startX = touchStartX.current
              const endX = event.changedTouches[0]?.clientX
              touchStartX.current = null
              if (startX === null || endX === undefined) return
              const delta = endX - startX
              if (Math.abs(delta) > 45) changeLightboxPhoto(delta > 0 ? -1 : 1)
            }}
            onClick={(event) => {
              if (event.target === event.currentTarget) setLightbox(null)
            }}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Закрити фотогалерею"
              className="absolute right-4 top-4 z-20 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="size-6" aria-hidden="true" />
            </button>
            <div className="relative h-[78vh] w-full max-w-6xl">
              <Image
                src={lightbox.photos[lightbox.index]}
                alt={lightbox.alt}
                fill
                priority
                sizes="100vw"
                className="object-contain"
              />
            </div>
            {lightbox.photos.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => changeLightboxPhoto(-1)}
                  aria-label="Попереднє фото"
                  className="absolute left-2 top-1/2 z-20 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
                >
                  <ChevronLeft className="size-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => changeLightboxPhoto(1)}
                  aria-label="Наступне фото"
                  className="absolute right-2 top-1/2 z-20 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
                >
                  <ChevronRight className="size-6" aria-hidden="true" />
                </button>
              </>
            ) : null}
            <div className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-full bg-black/60 px-4 py-2 text-center text-sm text-white backdrop-blur-sm">
              <span className="font-medium">{lightbox.title}</span>
              <span className="mx-2 text-white/50">·</span>
              <span className="tabular-nums">{lightbox.index + 1} / {lightbox.photos.length}</span>
            </div>
          </div>
        ) : null}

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
            <h3 className="font-serif text-3xl font-medium leading-tight text-snow md:text-4xl">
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
