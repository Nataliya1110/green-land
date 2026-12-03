'use client'

import { useEffect, useRef, useState, type VideoHTMLAttributes } from 'react'

type LazyVideoProps = Omit<VideoHTMLAttributes<HTMLVideoElement>, 'src' | 'preload'> & {
  src: string
  videoElementRef?: { current: HTMLVideoElement | null }
}

export function LazyVideo({ src, videoElementRef, ...props }: LazyVideoProps) {
  const localRef = useRef<HTMLVideoElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const video = localRef.current
    if (!video) return

    if (!('IntersectionObserver' in window)) {
      setShouldLoad(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '400px 0px' },
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const setVideoRef = (node: HTMLVideoElement | null) => {
    localRef.current = node
    if (videoElementRef) videoElementRef.current = node
  }

  return (
    <video
      ref={setVideoRef}
      {...props}
      src={shouldLoad ? src : undefined}
      preload={shouldLoad ? 'metadata' : 'none'}
    />
  )
}
