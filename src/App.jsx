import { useEffect } from 'react'
import { useReveal } from './hooks/useReveal'
import { useCardTilt } from './hooks/useCardTilt'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Process from './components/Process'
import WhyUs from './components/WhyUs'
import Pricing from './components/Pricing'
import FirstStory from './components/FirstStory'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  useReveal()
  useCardTilt()

  // Global Spotlight tracking
  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!isFinePointer || isReducedMotion) return

    let raf = null
    const root = document.documentElement

    const onMove = (e) => {
      if (!raf) {
        raf = requestAnimationFrame(() => {
          root.style.setProperty('--mouse-x', `${e.clientX}px`)
          root.style.setProperty('--mouse-y', `${e.clientY}px`)
          raf = null
        })
      }
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  // Magnetic button effect - Optimized
  useEffect(() => {
    const btns = document.querySelectorAll('.btn-primary')
    const handlers = []
    
    btns.forEach((btn) => {
      let rect = null
      let raf = null
      
      const onEnter = () => { rect = btn.getBoundingClientRect() }
      
      const onMove = (e) => {
        if (!rect) rect = btn.getBoundingClientRect()
        const x = (e.clientX - rect.left - rect.width / 2) * 0.18
        const y = (e.clientY - rect.top - rect.height / 2) * 0.18
        
        if (!raf) {
          raf = requestAnimationFrame(() => {
            btn.style.transform = `translate3d(${x}px, ${y}px, 0) translateY(-2px)`
            raf = null
          })
        }
      }
      
      const onLeave = () => {
        if (raf) { cancelAnimationFrame(raf); raf = null; }
        btn.style.transform = ''
        rect = null
      }
      
      // Use passive true for better scrolling performance where possible
      btn.addEventListener('mouseenter', onEnter, { passive: true })
      btn.addEventListener('mousemove', onMove, { passive: true })
      btn.addEventListener('mouseleave', onLeave, { passive: true })
      
      handlers.push({ btn, onEnter, onMove, onLeave })
    })
    
    return () => {
      handlers.forEach(({ btn, onEnter, onMove, onLeave }) => {
        btn.removeEventListener('mouseenter', onEnter)
        btn.removeEventListener('mousemove', onMove)
        btn.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])

  return (
    <>
      <div className="global-spotlight" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Process />
        <WhyUs />
        <Pricing />
        <FirstStory />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
