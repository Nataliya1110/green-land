'use client'

import { useRef, useState } from 'react'
import { Bird, Volume2, VolumeX } from 'lucide-react'

export function BirdSound() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (playing) {
      audio.pause()
      setPlaying(false)
      return
    }

    try {
      audio.volume = 0.28
      await audio.play()
      setPlaying(true)
    } catch {
      setPlaying(false)
    }
  }

  return (
    <>
      <audio ref={audioRef} src="/audio/birds.ogg" loop preload="none" />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? 'Вимкнути спів птахів' : 'Увімкнути спів птахів'}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-snow/30 bg-wood-dark/85 px-4 py-3 text-sm text-snow shadow-lg backdrop-blur-md transition-colors hover:bg-forest"
      >
        {playing ? (
          <Bird className="size-5 animate-pulse text-[#a8cc5c]" aria-hidden="true" />
        ) : (
          <Volume2 className="size-5" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">{playing ? 'Спів птахів — увімкнено' : 'Увімкнути звуки лісу'}</span>
        {playing ? <VolumeX className="size-4" aria-hidden="true" /> : null}
      </button>
    </>
  )
}
