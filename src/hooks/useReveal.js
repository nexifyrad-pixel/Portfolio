import { useEffect, useRef } from 'react'

/**
 * Attaches an IntersectionObserver to add 'visible' class
 * to elements with the 'reveal' class when they enter the viewport.
 */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-blur')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const siblings = [...entry.target.parentElement.children].filter((el) =>
              el.classList.contains('reveal') || el.classList.contains('reveal-blur')
            )
            const idx = siblings.indexOf(entry.target)
            entry.target.style.transitionDelay = `${idx * 80}ms`
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

/**
 * Animates a number from 0 to target over a duration.
 * @param {HTMLElement} el - The element to update
 * @param {number} target - Target number
 * @param {number} duration - Animation duration in ms
 */
export function animateCounter(el, target, duration = 2000) {
  if (!el) return
  const start = performance.now()
  const isDecimal = target % 1 !== 0
  const update = (now) => {
    const elapsed = now - start
    const progress = Math.min(elapsed / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 4)
    const current = eased * target
    el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current)
    if (progress < 1) requestAnimationFrame(update)
    else el.textContent = isDecimal ? target.toFixed(1) : target
  }
  requestAnimationFrame(update)
}

/**
 * Hook to animate counter when element enters viewport.
 */
export function useCounter(target) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animateCounter(el, parseFloat(target))
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target])
  return ref
}
