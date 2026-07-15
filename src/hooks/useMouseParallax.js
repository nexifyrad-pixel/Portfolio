import { useEffect } from 'react'

/**
 * Tracks both mouse (desktop) and touch (mobile) position over a target element.
 * Writes smoothly lerped --mx / --my CSS custom properties (-1 → 1) directly
 * onto the element, so parallax children read them via calc() without any re-renders.
 *
 * On touch devices the blobs still do a gentle ambient float (CSS keyframes) —
 * only on pointer devices do they switch to mouse-driven parallax.
 *
 * @param {React.RefObject} targetRef  element to attach listeners to
 * @param {number}          lerpFactor smoothing (0 = frozen, 1 = instant). Default 0.14
 */
export function useMouseParallax(targetRef, lerpFactor = 0.14) {
  useEffect(() => {
    const el = targetRef.current
    if (!el) return

    // Only activate full parallax when the device has a fine pointer (mouse / trackpad).
    // On coarse-pointer (touch) devices we attach a light touchmove handler instead,
    // but keep the ambient CSS keyframe running by NOT setting --parallax-active.
    const isFinePointer = window.matchMedia('(pointer: fine)').matches

    let rawX = 0
    let rawY = 0
    let curX = 0
    let curY = 0
    let raf = null
    let active = false // true while cursor/touch is inside the element

    // ── Helpers ──────────────────────────────────────────────────────────────
    const setVars = (x, y) => {
      el.style.setProperty('--mx', x.toFixed(4))
      el.style.setProperty('--my', y.toFixed(4))
    }

    const normalize = (clientX, clientY) => {
      const rect = el.getBoundingClientRect()
      return {
        x: ((clientX - rect.left) / rect.width - 0.5) * 2,
        y: ((clientY - rect.top) / rect.height - 0.5) * 2,
      }
    }

    // ── rAF loop (lerp) ───────────────────────────────────────────────────────
    const tick = () => {
      // If inactive and we've reached 0, go to sleep to save CPU
      if (!active && Math.abs(curX) < 0.001 && Math.abs(curY) < 0.001) {
        curX = 0; curY = 0;
        setVars(curX, curY)
        raf = null
        return
      }
      
      curX += (rawX - curX) * lerpFactor
      curY += (rawY - curY) * lerpFactor
      setVars(curX, curY)
      raf = requestAnimationFrame(tick)
    }

    // ── Mouse (desktop / fine-pointer) ────────────────────────────────────────
    const onMouseMove = (e) => {
      active = true
      const n = normalize(e.clientX, e.clientY)
      rawX = n.x
      rawY = n.y
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const onMouseLeave = () => {
      active = false
      rawX = 0
      rawY = 0
    }

    // ── Touch (mobile / coarse-pointer) ──────────────────────────────────────
    // Use a reduced depth multiplier on touch — element depth vars stay but
    // the effect is 40% as strong so it feels like natural tilt rather than
    // jarring jumps when the user scrolls through.
    const TOUCH_SCALE = 0.4

    const onTouchMove = (e) => {
      active = true
      const touch = e.touches[0]
      if (!touch) return
      const n = normalize(touch.clientX, touch.clientY)
      rawX = n.x * TOUCH_SCALE
      rawY = n.y * TOUCH_SCALE
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const onTouchEnd = () => {
      active = false
      rawX = 0
      rawY = 0
    }

    // ── Attach listeners ──────────────────────────────────────────────────────
    if (isFinePointer) {
      el.addEventListener('mousemove', onMouseMove, { passive: true })
      el.addEventListener('mouseleave', onMouseLeave)
    } else {
      // Touch: only attach touchmove (no rAF loop needed on coarse devices
      // since blobs fall back to CSS keyframes when --mx/--my stay at 0)
      el.addEventListener('touchmove', onTouchMove, { passive: true })
      el.addEventListener('touchend', onTouchEnd, { passive: true })
      el.addEventListener('touchcancel', onTouchEnd, { passive: true })
    }

    // Start the lerp loop (works for both pointer types)
    raf = requestAnimationFrame(tick)

    return () => {
      el.removeEventListener('mousemove', onMouseMove)
      el.removeEventListener('mouseleave', onMouseLeave)
      el.removeEventListener('touchmove', onTouchMove)
      el.removeEventListener('touchend', onTouchEnd)
      el.removeEventListener('touchcancel', onTouchEnd)
      cancelAnimationFrame(raf)
    }
  }, [targetRef, lerpFactor])
}
