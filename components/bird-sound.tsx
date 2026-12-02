'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Bird, VolumeX } from 'lucide-react'
import { useLanguage } from './language-provider'

const TARGET_VOLUME = 0.45
const UNLOCK_EVENTS = ['pointerdown', 'click', 'keydown', 'touchend'] as const

export function BirdSound() {
  const { t } = useLanguage()
  const audioRef = useRef<HTMLAudioElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const userMutedRef = useRef(false)
  const fadeRafRef = useRef<number>(0)
  const [playing, setPlaying] = useState(false)

  const fadeIn = useCallback((audio: HTMLAudioElement) => {
    window.cancelAnimationFrame(fadeRafRef.current)
    audio.volume = 0.05
    const start = performance.now()
    const duration = 1400

    const step = (now: number) => {
      if (audio.paused) return
      const progress = Math.min(1, (now - start) / duration)
      audio.volume = 0.05 + (TARGET_VOLUME - 0.05) * progress
      if (progress < 1) {
        fadeRafRef.current = window.requestAnimationFrame(step)
      }
    }

    fadeRafRef.current = window.requestAnimationFrame(step)
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = TARGET_VOLUME

    const removeListeners = () => {
      UNLOCK_EVENTS.forEach((evt) => window.removeEventListener(evt, onGesture, true))
      audio.removeEventListener('canplay', tryAutoPlay)
    }

    const startPlayback = () => {
      if (userMutedRef.current || !audio.paused) return
      audio
        .play()
        .then(() => {
          fadeIn(audio)
          removeListeners()
        })
        .catch(() => {})
    }

    function tryAutoPlay() {
      startPlayback()
    }

    function onGesture(e: Event) {
      if (buttonRef.current && e.target instanceof Node && buttonRef.current.contains(e.target)) {
        return
      }
      startPlayback()
    }

    UNLOCK_EVENTS.forEach((evt) =>
      window.addEventListener(evt, onGesture, { capture: true, passive: true }),
    )
    audio.addEventListener('canplay', tryAutoPlay)
    startPlayback()

    return () => {
      window.cancelAnimationFrame(fadeRafRef.current)
      removeListeners()
    }
  }, [fadeIn])

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (!audio.paused) {
      window.cancelAnimationFrame(fadeRafRef.current)
      audio.pause()
      userMutedRef.current = true
    } else {
      userMutedRef.current = false
      audio
        .play()
        .then(() => fadeIn(audio))
        .catch(() => {})
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        autoPlay
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src="/audio/birds.ogg" type="audio/ogg" />
        <source src="/audio/birds.mp3" type="audio/mpeg" />
      </audio>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? t.birdSound.turnOffAria : t.birdSound.turnOnAria}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-snow/30 bg-wood-dark/85 px-4 py-3 text-sm text-snow shadow-lg backdrop-blur-md transition-colors hover:bg-forest"
      >
        {playing ? (
          <Bird className="size-5 animate-pulse text-[#a8cc5c]" aria-hidden="true" />
        ) : (
          <VolumeX className="size-5 text-snow/85" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">
          {playing ? t.birdSound.activeLabel : t.birdSound.inactiveLabel}
        </span>
      </button>
    </>
  )
}
