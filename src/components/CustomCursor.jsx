import { useEffect, useRef, useState } from 'react'

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, [role="button"], label, .cursor-pointer'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)')
    if (!media.matches) return

    setEnabled(true)
    document.documentElement.classList.add('has-custom-cursor')

    let mouseX = -100
    let mouseY = -100
    let ringX = -100
    let ringY = -100
    let isVisible = false
    let isHovering = false
    let isPressed = false
    let rafId = null

    const updateDotAndRing = () => {
      // Smooth springy lerp for the trailing outer ring
      const ease = 0.14
      ringX += (mouseX - ringX) * ease
      ringY += (mouseY - ringY) * ease

      if (dotRef.current) {
        const dotScale = isPressed ? 0.7 : isHovering ? 0.65 : 1
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${dotScale})`
        dotRef.current.style.opacity = isVisible ? '1' : '0'
      }

      if (ringRef.current) {
        const ringScale = isPressed ? 0.85 : isHovering ? 1.45 : 1
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`
        ringRef.current.style.opacity = isVisible ? '1' : '0'
        ringRef.current.dataset.hover = isHovering ? 'true' : 'false'
      }

      rafId = window.requestAnimationFrame(updateDotAndRing)
    }

    const onMouseMove = (e) => {
      if (!isVisible) {
        ringX = e.clientX
        ringY = e.clientY
        isVisible = true
      }
      mouseX = e.clientX
      mouseY = e.clientY

      const target = e.target
      isHovering = Boolean(target && target.closest && target.closest(INTERACTIVE_SELECTOR))
    }

    const onMouseDown = () => {
      isPressed = true
    }

    const onMouseUp = () => {
      isPressed = false
    }

    const onMouseLeave = () => {
      isVisible = false
    }

    const onMouseEnter = () => {
      isVisible = true
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mousedown', onMouseDown, { passive: true })
    window.addEventListener('mouseup', onMouseUp, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)
    document.addEventListener('mouseenter', onMouseEnter)

    rafId = window.requestAnimationFrame(updateDotAndRing)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      document.removeEventListener('mouseleave', onMouseLeave)
      document.removeEventListener('mouseenter', onMouseEnter)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
    </>
  )
}
