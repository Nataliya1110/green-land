'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { ArrowUpRight, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { links } from '@/lib/site'
import { useLanguage } from './language-provider'
import { SectionHeading } from './section-heading'

const promoVideoSrc = '/assets/aistudio/Download_ca7f5775.mp4'
const videos = ['/media/video-1.mp4', '/media/video-2.mp4', '/media/video-4.mp4', '/media/video-5.mp4']

const photoSrcs = [
  '/media/photo-1.jpg',
  '/media/photo-2.jpg',
  '/media/photo-4.jpg',
  '/media/photo-5.jpg',
  '/media/photo-8.jpg',
  '/media/photo-9.jpg',
]

export function Gallery() {
  const { t } = useLanguage()
  const promoRef = useRef<HTMLVideoElement>(null)
  const [isMuted, setIsMuted] = useState(true)
  const [isPlaying, setIsPlaying] = useState(true)

  const togglePlay = () => {
    const video = promoRef.current
    if (!video) return
    if (video.paused) {
      video.play().catch(() => {})
      setIsPlaying(true)
    } else {
      video.pause()
      setIsPlaying(false)
    }
  }

  const toggleMute = () => {
    const video = promoRef.current
    if (!video) return
    const nextMuted = !isMuted
    video.muted = nextMuted
    setIsMuted(nextMuted)
    if (!nextMuted && video.paused) {
      video.play().catch(() => {})
      setIsPlaying(true)
    }
  }

  return (
    <section id="gallery" className="bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow={t.gallery.eyebrow}
          title={t.gallery.title}
          text={t.gallery.text}
        />

        <div className="mt-14 grid items-center gap-8 rounded-3xl bg-card p-5 ring-1 ring-border md:grid-cols-[290px_1fr] md:p-8 lg:grid-cols-[320px_1fr] lg:gap-12">
          <div className="relative mx-auto aspect-[9/16] w-full max-w-[320px] overflow-hidden rounded-2xl bg-wood-dark">
            <video
              ref={promoRef}
              src={promoVideoSrc}
              autoPlay
              muted={isMuted}
              loop
              playsInline
              preload="metadata"
              aria-label={t.gallery.promoVideoAria}
              className="size-full object-cover"
            />
            <div className="absolute bottom-3 right-3 flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? t.gallery.promoPauseAria : t.gallery.promoPlayAria}
                className="flex size-10 items-center justify-center rounded-full bg-wood-dark/80 text-snow backdrop-blur-md transition-colors hover:bg-wood-dark"
              >
                {isPlaying ? (
                  <Pause className="size-4" aria-hidden="true" />
                ) : (
                  <Play className="size-4 translate-x-0.5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? t.gallery.promoUnmuteAria : t.gallery.promoMuteAria}
                className="flex size-10 items-center justify-center rounded-full bg-wood-dark/80 text-snow backdrop-blur-md transition-colors hover:bg-wood-dark"
              >
                {isMuted ? (
                  <VolumeX className="size-4" aria-hidden="true" />
                ) : (
                  <Volume2 className="size-4 text-[#a8cc5c]" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-forest">
              {t.gallery.promoEyebrow}
            </p>
            <h3 className="mt-3 font-serif text-3xl font-medium leading-tight text-wood-dark md:text-4xl">
              {t.gallery.promoTitle}
            </h3>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
              {t.gallery.promoText}
            </p>
            <ul className="mt-6 flex flex-col gap-2.5 text-sm text-foreground/85">
              {t.gallery.promoHighlights.map((item) => (
                <li key={item} className="border-l-2 border-wood pl-3">
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={links.instagramDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-forest px-6 py-3 text-sm font-medium text-snow transition-colors hover:bg-forest/90"
              >
                {t.gallery.promoCta}
              </a>
              <a
                href={links.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-wood-dark underline-offset-4 hover:underline"
              >
                {t.gallery.promoTiktok}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {videos.map((src) => (
            <li key={src} className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-wood-dark">
              <video
                src={src}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={t.gallery.videoAria}
                className="size-full object-cover"
              />
            </li>
          ))}
        </ul>

        <ul className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3">
          {photoSrcs.map((src, idx) => (
            <li key={src} className="group relative aspect-[3/4] overflow-hidden rounded-2xl">
              <Image
                src={src}
                alt={t.gallery.photoAlts[idx]}
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
