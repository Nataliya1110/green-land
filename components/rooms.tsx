'use client'

import Image from 'next/image'
import {
  ArrowUpRight,
  Bath,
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

const defaultFeatureIcons = [Users, Utensils, Sunrise, Bath]
const mansardFeatureIcons = [Users, Sparkles, Trees, Coffee]

export function Rooms() {
  const { locale, t } = useLanguage()
  const rooms = conversionContent[locale].rooms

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
            return (
              <li
                key={room.id}
                className="group flex flex-col overflow-hidden rounded-2xl bg-card shadow-sm"
              >
                <div className="relative aspect-[16/11] overflow-hidden">
                  <Image
                    src={room.image}
                    alt={room.alt}
                    fill
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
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
