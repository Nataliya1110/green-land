'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDown, MapPin, Mountain, UtensilsCrossed, Volume2, VolumeX } from 'lucide-react'
import { conversionContent } from '@/lib/i18n-conversion'
import { useLanguage } from './language-provider'

const bulletIcons = [Mountain, UtensilsCrossed, Mountain]
const heroVideoUrl = '/media/video-7.mp4'
const googleMapsLocationUrl = 'https://www.google.com/maps/search/?api=1&query=48.344518%2C24.4319733'

export function Hero() {
  const { locale, t } = useLanguage()
  const hero = conversionContent[locale].hero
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
      <div className="absolute inset-0 z-20 bg-gradient-to-b from-wood-dark/45 via-wood-dark/25 to-wood-dark/75" />

      <button
        type="button"
        onClick={toggleHeroSound}
        aria-label={soundEnabled ? 'Вимкнути звук відео' : 'Увімкнути звук відео'}
        title={soundEnabled ? 'Вимкнути звук' : 'Увімкнути звук'}
        aria-pressed={soundEnabled}
        className="fixed bottom-5 right-5 z-[100] flex size-10 items-center justify-center rounded-full border border-snow/35 bg-wood-dark/55 text-snow/90 shadow-lg backdrop-blur-md transition-colors hover:border-snow/65 hover:bg-wood-dark/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-snow sm:bottom-7 sm:right-7"
      >
        {soundEnabled ? <Volume2 className="size-4" aria-hidden="true" /> : <VolumeX className="size-4" aria-hidden="true" />}
      </button>

      <div className="relative z-30 mx-auto w-full max-w-7xl px-5 pb-20 pt-36 md:px-8 md:pb-28">
        <a
          href={googleMapsLocationUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${hero.badge} — відкрити Google Maps з координатами 48.344518, 24.431973`}
          className="mb-5 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#d5e7ad] transition-colors hover:text-white sm:text-xs"
        >
          <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
          <span>{hero.badge}</span>
        </a>

        <h1 className="max-w-4xl text-balance font-serif text-4xl font-medium leading-[1.06] text-snow sm:text-5xl md:text-6xl lg:text-7xl">
          {hero.title}
        </h1>

        <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-snow/88 sm:text-lg">
          {hero.subtitle}
        </p>

        <ul className="mt-7 flex max-w-3xl flex-wrap items-center gap-x-5 gap-y-2.5 text-xs tracking-wide text-snow/90 sm:gap-x-7 sm:text-sm">
          {hero.bullets.map((bullet, idx) => {
            const Icon = bulletIcons[idx] ?? Mountain
            return (
              <li key={bullet} className="inline-flex items-center gap-2">
                <Icon className="size-3.5 shrink-0 text-[#c5df91]" aria-hidden="true" />
                <span>{bullet}</span>
              </li>
            )
          })}
        </ul>

        <div className="mt-9">
          <a
            href="#rooms"
            className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#f5f1e8] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#263d2d] shadow-lg transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-snow"
          >
            {hero.ctaSecondary}
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        </div>

        <p className="mt-4 text-xs tracking-wide text-snow/70 sm:text-sm">
          {hero.microtext}
        </p>
      </div>
    </section>
  )
}
