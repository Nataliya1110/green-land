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
  const leafRef = useRef<HTMLDivElement>(null)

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
      if (leafRef.current) {
        leafRef.current.style.setProperty('--twig-tilt', `${tilt.toFixed(2)}deg`)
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
        ref={leafRef}
        className="relative -translate-x-[4px] -translate-y-[4px] transition-transform duration-150 ease-out"
        style={{
          transformOrigin: '4px 4px',
          transform: `rotate(calc(var(--twig-tilt, 0deg) + ${hovering ? '-6deg' : '0deg'})) scale(${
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
            className={hovering ? 'animate-twig-leaf-hover' : 'animate-twig-leaf'}
            style={{ transformOrigin: '4px 4px' }}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Cream outline for crisp visibility over both dark wood and light backgrounds */}
            <path
              d="M4 4 C14 5, 25 11, 29 21 C30.5 24.5, 30 28, 28 29 C24.5 30, 19.5 29.5, 15 26 C8.5 21, 5 12, 4 4 Z"
              fill={hovering ? '#77b349' : '#639a3e'}
              stroke="#fbf8f2"
              strokeWidth="2"
            />
            {/* Sunlit upper half of the green leaf */}
            <path
              d="M4 4 C14 5, 25 11, 29 21 C30.5 24.5, 30 28, 28 29 C23 23.5, 13.5 14, 4 4 Z"
              fill={hovering ? '#9cd261' : '#7cb84f'}
            />
            {/* Central midrib & short green stem */}
            <path d="M4 4 C13.5 14, 23 23.5, 33 32" stroke="#fbf8f2" strokeWidth="2.4" />
            <path
              d="M4 4 C13.5 14, 23 23.5, 33 32"
              stroke={hovering ? '#538632' : '#457029'}
              strokeWidth="1.2"
            />
            {/* Delicate leaf veins */}
            <path
              d="M12.5 12.5 C16.5 12, 20 12.8, 23 15 M17.5 17.5 C21.5 17, 25 18, 27.5 20.5 M12.5 12.5 C11.5 16.5, 12.5 20, 15 23 M17.5 17.5 C16.8 21.5, 18 24.8, 21 27"
              stroke={hovering ? '#dcf4aa' : '#c3e489'}
              strokeWidth="0.95"
            />
            {hovering && (
              <circle cx="4" cy="4" r="1.6" fill="#c7eb82" stroke="#fbf8f2" strokeWidth="0.8" />
            )}
          </g>
        </svg>
      </div>
    </div>
  )
}
