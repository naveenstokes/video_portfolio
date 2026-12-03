import { useEffect, useRef } from 'react'

/**
 * Subtle studio spotlight that gently tracks pointer movement on fine-pointer
 * desktop devices without causing React re-renders.
 */
export default function CursorGlow() {
  const glowRef = useRef(null)

  useEffect(() => {
    const el = glowRef.current
    if (!el || typeof window === 'undefined') return

    const isTouchOrReduced =
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (isTouchOrReduced) return

    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 3
    let currentX = targetX
    let currentY = targetY
    let rafId = null
    let visible = false

    const onMouseMove = (e) => {
      targetX = e.clientX
      targetY = e.clientY
      if (!visible) {
        visible = true
        el.style.opacity = '1'
      }
    }

    const onMouseLeave = () => {
      visible = false
      el.style.opacity = '0'
    }

    const tick = () => {
      currentX += (targetX - currentX) * 0.12
      currentY += (targetY - currentY) * 0.12
      el.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)
    rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 hidden h-[480px] w-[480px] rounded-full opacity-0 transition-opacity duration-500 md:block"
      style={{
        background:
          'radial-gradient(circle, rgba(229, 184, 105, 0.08) 0%, rgba(125, 162, 255, 0.03) 38%, transparent 70%)',
      }}
    />
  )
}
