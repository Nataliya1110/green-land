'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDown, Car, MapPin, Mountain, UtensilsCrossed, Volume2, VolumeX } from 'lucide-react'
import { openBookingModal } from '@/lib/booking'
import { conversionContent } from '@/lib/i18n-conversion'
import { useLanguage } from './language-provider'

const bulletIcons = [Mountain, UtensilsCrossed, Car]
const heroVideoUrl = '/media/video-7.mp4'
const googleMapsLocationUrl = 'https://www.google.com/maps/search/?api=1&query=48.344518%2C24.4319733'

export function Hero() {
  const { locale, t } = useLanguage()
  const hero = conversionContent[locale].hero
  const bookingOffer = {
    uk: { title: 'Бронюйте через сайт — отримуйте знижку 5%', action: 'Забронювати зі знижкою' },
    en: { title: 'Book directly through our website and get 5% off', action: 'Book with 5% off' },
    ro: { title: 'Rezervă direct pe site și primești 5% reducere', action: 'Rezervă cu reducere' },
    md: { title: 'Rezervă direct pe site și primești 5% reducere', action: 'Rezervă cu reducere' },
    pl: { title: 'Rezerwuj bezpośrednio przez stronę i otrzymaj 5% rabatu', action: 'Rezerwuj z rabatem' },
  }[locale]
  const heroVideoRef = useRef<HTMLVideoElement>(null)
  const [soundEnabled, setSoundEnabled] = useState(false)

  useEffect(() => {
    const enableSoundAfterInteraction = (event: PointerEvent) => {
      const target = event.target
      if (target instanceof Element && target.closest('[data-hero-sound-toggle]')) return

      const video = heroVideoRef.current
      if (!video || !video.muted) return

      video.muted = false
      video.defaultMuted = false
      video.volume = 1
      void video.play().then(() => {
        setSoundEnabled(true)
        window.removeEventListener('pointerdown', enableSoundAfterInteraction)
      }).catch(() => {
        video.muted = true
        video.defaultMuted = true
        setSoundEnabled(false)
      })
    }

    window.addEventListener('pointerdown', enableSoundAfterInteraction)
    return () => window.removeEventListener('pointerdown', enableSoundAfterInteraction)
  }, [])

  const toggleHeroSound = () => {
    const video = heroVideoRef.current
    if (!video) return

    const enableSound = video.muted
    video.muted = !enableSound
    video.defaultMuted = !enableSound
    video.volume = 1
    setSoundEnabled(enableSound)

    if (enableSound) {
      void video.play().catch(() => {
        video.muted = true
        video.defaultMuted = true
        setSoundEnabled(false)
      })
    }
  }

  return (
    <section id="top" className="relative flex min-h-svh items-end overflow-hidden bg-wood-dark">
      <video
        ref={heroVideoRef}
        src={heroVideoUrl}
        poster="/media/hero-bukovel.png"
        title="Green Land Bukovel — video"
        autoPlay
        muted={!soundEnabled}
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 z-10 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 object-cover"
      />
      <div className="absolute inset-0 z-20 bg-gradient-to-b from-wood-dark/55 via-wood-dark/35 to-wood-dark/65" />

      <button
        type="button"
        onClick={toggleHeroSound}
        aria-label={soundEnabled ? 'Вимкнути звук відео' : 'Увімкнути звук відео'}
        aria-pressed={soundEnabled}
        className="fixed bottom-5 right-5 z-[100] inline-flex min-h-11 items-center gap-2 rounded-full border border-snow/45 bg-wood-dark/80 px-4 py-2 text-sm font-medium text-snow shadow-xl backdrop-blur-md transition-colors hover:bg-wood-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-snow sm:bottom-7 sm:right-7"
      >
        {soundEnabled ? <Volume2 className="size-4" aria-hidden="true" /> : <VolumeX className="size-4" aria-hidden="true" />}
        {soundEnabled ? 'Вимкнути звук' : 'Увімкнути звук'}
      </button>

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
            className="relative top-[10px] cursor-pointer min-h-12 rounded-full bg-snow px-7 py-3.5 font-medium text-wood-dark transition-colors hover:bg-[#e7dccb]"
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

        <div className="mt-7 flex max-w-2xl flex-col gap-3 rounded-2xl border border-[#a8cc5c]/55 bg-wood-dark/75 px-5 py-4 shadow-xl backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:gap-5">
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#a8cc5c]/15 text-[#c7e58c]">
              <span className="text-xl font-semibold">5%</span>
            </span>
            <p className="text-sm font-medium leading-snug text-snow sm:text-base">{bookingOffer.title}</p>
          </div>
          <button
            type="button"
            onClick={() => openBookingModal()}
            className="min-h-11 shrink-0 rounded-full bg-[#a8cc5c] px-5 py-2.5 text-sm font-semibold text-wood-dark transition-colors hover:bg-[#b9d978]"
          >
            {bookingOffer.action}
          </button>
        </div>

        <p className="mt-3.5 text-xs tracking-wide text-snow/75 sm:text-sm">
          {hero.microtext}
        </p>
      </div>
    </section>
  )
}
