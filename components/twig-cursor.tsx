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
  const poleRef = useRef<HTMLDivElement>(null)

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
      if (poleRef.current) {
        poleRef.current.style.setProperty('--pole-tilt', `${tilt.toFixed(2)}deg`)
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
        ref={poleRef}
        className="relative -translate-x-[4px] -translate-y-[4px] transition-transform duration-150 ease-out"
        style={{
          transformOrigin: '4px 4px',
          transform: `rotate(calc(var(--pole-tilt, 0deg) + ${hovering ? '-5deg' : '0deg'})) scale(${
            pressed ? 0.88 : hovering ? 1.14 : 1
          })`,
        }}
      >
        <svg
          width="38"
          height="38"
          viewBox="0 0 38 38"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible drop-shadow-[0_2px_3px_rgba(43,33,24,0.3)]"
        >
          {/* Alpine ski pole: ergonomic grip, wrist strap, shaft, basket and tip */}
          <g strokeLinecap="round" strokeLinejoin="round">
            <path d="M5.5 4.5 C2.8 2.8 2.3 6.8 4.8 9.1 C6.5 10.7 8.2 9.7 8.5 8.1" stroke="#2f4a36" strokeWidth="1.35" />
            <path d="M4.8 8.2 L7.2 10.5" stroke="#9a6b3f" strokeWidth="1.2" />
            <path d="M7.1 8.1 L10.2 5.1 Q11.2 4.1 12.2 5.1 L13.4 6.3 Q14.2 7.1 13.4 8 L10.5 10.9 Q9.5 11.9 8.5 10.9 L7.1 9.5 Q6.3 8.7 7.1 8.1Z" fill="#2f4a36" stroke="#f7f3ea" strokeWidth="1.15" />
            <path d="M11.2 10.2 L31.2 30.2" stroke="#2f4a36" strokeWidth="3.1" />
            <path d="M11.2 10.2 L31.2 30.2" stroke="#d9cbb6" strokeWidth="1" />
            <path d="M24.8 23.8 L29.4 19.2" stroke="#9a6b3f" strokeWidth="1.5" />
            <path d="M26.3 25.3 L30.9 20.7" stroke="#9a6b3f" strokeWidth="1.5" />
            <path d="M30.2 29.2 L33.2 32.2 L31.1 34.3 L28.1 31.3Z" fill="#9a6b3f" stroke="#f7f3ea" strokeWidth="1" />
            <path d="M31.1 34.1 L32.7 35.7" stroke="#2f4a36" strokeWidth="1.7" />
            {hovering && <path d="M5 4 L3.2 2.2 M2.8 8.2 L1 8.8" stroke="#a8cc5c" strokeWidth="1.4" />}
          </g>
        </svg>
      </div>
    </div>
  )
}
