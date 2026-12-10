'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { ArrowDown, Car, MapPin, Mountain, UtensilsCrossed } from 'lucide-react'
import { openBookingModal } from '@/lib/booking'
import { conversionContent } from '@/lib/i18n-conversion'
import { useLanguage } from './language-provider'

const bulletIcons = [Mountain, UtensilsCrossed, Car]
const heroVideoId = '5VwBcgd0998'
const heroVideoUrl = `https://www.youtube-nocookie.com/embed/${heroVideoId}?autoplay=1&mute=1&loop=1&playlist=${heroVideoId}&controls=0&playsinline=1&rel=0&enablejsapi=1`
const googleMapsLocationUrl = 'https://www.google.com/maps/search/?api=1&query=48.344518%2C24.4319733'

export function Hero() {
  const { locale, t } = useLanguage()
  const hero = conversionContent[locale].hero
  const heroVideoRef = useRef<HTMLIFrameElement>(null)

  const keepHeroVideoMuted = () => {
    const player = heroVideoRef.current?.contentWindow
    if (!player) return

    const targetOrigin = 'https://www.youtube-nocookie.com'
    player.postMessage(JSON.stringify({ event: 'command', func: 'mute', args: [] }), targetOrigin)
    player.postMessage(JSON.stringify({ event: 'command', func: 'setVolume', args: [0] }), targetOrigin)
  }
  return (
    <section id="top" className="relative flex min-h-svh items-end overflow-hidden bg-wood-dark">
      <Image
        src="/media/hero-bukovel.png"
        alt={t.hero.imageAlt}
        fill
        priority
        quality={70}
        sizes="100vw"
        className="animate-slow-zoom z-0 object-cover"
      />
      <iframe
        ref={heroVideoRef}
        onLoad={keepHeroVideoMuted}
        src={heroVideoUrl}
        title="Green Land Bukovel — video"
        aria-hidden="true"
        tabIndex={-1}
        allow="autoplay; encrypted-media; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        loading="eager"
        className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 border-0"
      />
      <div className="absolute inset-0 z-20 bg-gradient-to-b from-wood-dark/85 via-wood-dark/65 to-wood-dark/90" />

      <div className="relative z-30 mx-auto w-full max-w-7xl px-5 pb-16 pt-36 md:px-8 md:pb-24">
        <a
          href={googleMapsLocationUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${hero.badge} — відкрити Google Maps з координатами 48.344518, 24.431973`}
          className="mb-4 inline-flex items-center gap-2 rounded-md border border-snow/20 bg-wood-dark/55 px-3 py-1.5 text-xs font-medium tracking-wide text-snow/95 backdrop-blur-sm transition-colors hover:border-snow/45 hover:bg-wood-dark/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-snow sm:text-sm"
        >
          <MapPin className="size-3.5 shrink-0 text-[#a8cc5c]" aria-hidden="true" />
          <span>{hero.badge}</span>
        </a>

        <h1 className="max-w-4xl text-balance font-serif text-4xl font-medium leading-[1.06] text-snow sm:text-5xl md:text-6xl lg:text-6xl">
          {hero.title}
        </h1>

        <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-snow/88 sm:text-lg">
          {hero.subtitle}
        </p>

        <ul className="mt-6 grid max-w-3xl gap-2.5 text-sm text-snow/90 sm:grid-cols-3 sm:gap-4">
          {hero.bullets.map((bullet, idx) => {
            const Icon = bulletIcons[idx]
            return (
              <li
                key={bullet}
                className="flex items-start gap-2.5 rounded-xl border border-snow/15 bg-wood-dark/50 px-3.5 py-2.5 backdrop-blur-sm"
              >
                <Icon className="mt-0.5 size-4 shrink-0 text-[#a8cc5c]" aria-hidden="true" />
                <span className="leading-snug">{bullet}</span>
              </li>
            )
          })}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => openBookingModal()}
            className="cursor-pointer min-h-12 rounded-full bg-snow px-7 py-3.5 font-medium text-wood-dark transition-colors hover:bg-[#e7dccb]"
          >
            {hero.ctaPrimary}
          </button>
          <a
            href="#rooms"
            className="flex items-center gap-2 min-h-12 rounded-full border border-snow/45 bg-wood-dark/35 px-7 py-3.5 text-snow backdrop-blur-sm transition-colors hover:bg-snow/15"
          >
            {hero.ctaSecondary}
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        </div>

        <p className="mt-3.5 text-xs tracking-wide text-snow/75 sm:text-sm">
          {hero.microtext}
        </p>
      </div>
    </section>
  )
}
