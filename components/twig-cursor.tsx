'use client'

import { useEffect, useRef, useState } from 'react'

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, label, input, select, textarea'

// Transparent isolated icicle image used as a photographic cursor.
const ICICLE_IMAGE =
  'https://png.pngtree.com/png-clipart/20241121/original/pngtree-icicle-png-image_17275835.png'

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
        targetTilt = Math.max(-10, Math.min(10, dx * 0.45))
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

    const onPointerUp = () => setPressed(false)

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
        className="relative"
        style={{
          transformOrigin: '50% 100%',
          transform: `translate(-13px, -78px) rotate(calc(45deg + var(--icicle-tilt, 0deg))) scale(${
            pressed ? 0.92 : hovering ? 1.12 : 1
          })`,
          transition: 'transform 150ms ease-out',
        }}
      >
        <img
          src={ICICLE_IMAGE}
          alt=""
          draggable={false}
          className="block h-[78px] w-[28px] select-none object-fill drop-shadow-[0_2px_3px_rgba(20,45,65,0.28)]"
          style={{ filter: "saturate(1.28) contrast(1.08)" }}
        />
      </div>
    </div>
  )
}
