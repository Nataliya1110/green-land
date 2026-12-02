'use client'

import { useEffect, useRef, useState } from 'react'

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, label, input, select, textarea'

export function TwigCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [pressed, setPressed] = useState(false)

  const cursorRef = useRef<HTMLDivElement>(null)
  const icicleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const sync = () => {
      const active = finePointer.matches && !reducedMotion.matches
      setEnabled(active)
      if (active) {
        document.documentElement.dataset.twigCursor = 'active'
      } else {
        delete document.documentElement.dataset.twigCursor
      }
    }

    sync()
    finePointer.addEventListener('change', sync)
    reducedMotion.addEventListener('change', sync)

    return () => {
      finePointer.removeEventListener('change', sync)
      reducedMotion.removeEventListener('change', sync)
      delete document.documentElement.dataset.twigCursor
    }
  }, [])

  useEffect(() => {
    if (!enabled) return

    let x = -100
    let y = -100
    let lastX = -100
    let tilt = 0
    let targetTilt = 0
    let rafId = 0

    const animate = () => {
      tilt += (targetTilt - tilt) * 0.14
      targetTilt *= 0.85

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      }
      if (icicleRef.current) {
        icicleRef.current.style.setProperty('--icicle-tilt', `${tilt.toFixed(2)}deg`)
      }

      rafId = window.requestAnimationFrame(animate)
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse') return

      x = e.clientX
      y = e.clientY

      if (lastX !== -100) {
        const dx = x - lastX
        targetTilt = Math.max(-14, Math.min(14, dx * 0.65))
      }
      lastX = x

      const target = e.target as Element | null
      setHovering(Boolean(target?.closest(INTERACTIVE_SELECTOR)))
      setVisible(true)
    }

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse') return
      setPressed(true)
    }

    const onPointerUp = () => {
      setPressed(false)
    }

    const onLeave = () => {
      setVisible(false)
      setHovering(false)
      setPressed(false)
      lastX = -100
    }

    rafId = window.requestAnimationFrame(animate)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    window.addEventListener('blur', onLeave)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] will-change-transform"
      style={{
        opacity: visible ? 1 : 0,
        transition: 'opacity 180ms ease',
      }}
    >
      <div
        ref={icicleRef}
        className="relative -translate-x-[4px] -translate-y-[4px] transition-transform duration-150 ease-out"
        style={{
          transformOrigin: '4px 4px',
          transform: `rotate(calc(var(--icicle-tilt, 0deg) + ${hovering ? '-5deg' : '0deg'})) scale(${
            pressed ? 0.88 : hovering ? 1.14 : 1
          })`,
        }}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible drop-shadow-[0_2px_4px_rgba(43,33,24,0.28)]"
        >
          <g
            
            style={{ transformOrigin: '4px 4px' }}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Frosted icicle with a clear outline for visibility on every background */}
            <path
              d="M4 4 C11 4.5, 19 7, 23 12 C20 19, 16 26, 12 32 C9 25, 7 18, 6 11 C5 8, 4.5 6, 4 4 Z"
              fill={hovering ? '#b9edff' : '#8ed8f2'}
              stroke="#f7fbff"
              strokeWidth="2"
            />
            {/* Translucent icy highlight */}
            <path
              d="M4 4 C11 4.5, 19 7, 23 12 C20 19, 16 26, 12 32 C11 24, 8 12, 4 4 Z"
              fill={hovering ? '#e6f9ff' : '#c8f0ff'}
            />
            {/* Bright ice ridge */}
            <path d="M4 4 C9 12, 11 22, 12 32" stroke="#f7fbff" strokeWidth="2.4" />
            <path
              d="M4 4 C9 12, 11 22, 12 32"
              stroke={hovering ? '#70b8d6' : '#5ca6c8'}
              strokeWidth="1.2"
            />
            {/* Fine frozen facets */}
            <path
              d="M8 9 C13 10, 17 11, 20 14 M9 15 C12 16, 15 18, 17 20 M10 21 L13 25"
              stroke={hovering ? '#ffffff' : '#e8f8ff'}
              strokeWidth="1.1"
            />
            {hovering && (
              <circle cx="4" cy="4" r="1.6" fill="#e8f8ff" stroke="#ffffff" strokeWidth="0.8" />
            )}
          </g>
        </svg>
      </div>
    </div>
  )
}
