import { useEffect } from 'react'

export function useCardTilt() {
  useEffect(() => {
    // Only apply on devices with fine pointers (mice), avoid tilting on mobile touches
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    
    if (!isFinePointer || isReducedMotion) return

    const cards = document.querySelectorAll('.glass-card')
    const handlers = []

    cards.forEach((card) => {
      let rect = null
      let raf = null
      
      const onEnter = () => {
        rect = card.getBoundingClientRect()
        // Override the default CSS transition so the tilt reacts instantly to the mouse
        card.style.transition = 'transform 0.1s ease-out, box-shadow 0.25s ease'
      }

      const onMove = (e) => {
        if (!rect) rect = card.getBoundingClientRect()
        
        // Calculate mouse position relative to center of card (-1 to 1)
        const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2)
        const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2)
        
        // Tilt limits (4 degrees max, inverted for natural physical feel)
        const tiltX = -y * 4
        const tiltY = x * 4
        
        if (!raf) {
          raf = requestAnimationFrame(() => {
            // Apply 3D perspective tilt and a subtle 1.01 scale for elevation
            card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.01, 1.01, 1.01)`
            raf = null
          })
        }
      }

      const onLeave = () => {
        if (raf) { cancelAnimationFrame(raf); raf = null; }
        // Restore transition for a smooth, spring-like return to resting state
        card.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.4, 0.64, 1), box-shadow 0.25s ease'
        card.style.transform = ''
        rect = null
      }

      card.addEventListener('mouseenter', onEnter, { passive: true })
      card.addEventListener('mousemove', onMove, { passive: true })
      card.addEventListener('mouseleave', onLeave, { passive: true })
      
      handlers.push({ card, onEnter, onMove, onLeave })
    })

    return () => {
      handlers.forEach(({ card, onEnter, onMove, onLeave }) => {
        card.removeEventListener('mouseenter', onEnter)
        card.removeEventListener('mousemove', onMove)
        card.removeEventListener('mouseleave', onLeave)
        card.style.transition = ''
      })
    }
  }, [])
}
