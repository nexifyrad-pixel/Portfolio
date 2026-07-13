import { useEffect } from 'react'
import { useReveal } from './hooks/useReveal'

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

  // Magnetic button effect
  useEffect(() => {
    const btns = document.querySelectorAll('.btn-primary')
    const handlers = []
    btns.forEach((btn) => {
      const onMove = (e) => {
        const rect = btn.getBoundingClientRect()
        const x = e.clientX - rect.left - rect.width / 2
        const y = e.clientY - rect.top - rect.height / 2
        btn.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px) translateY(-2px)`
      }
      const onLeave = () => { btn.style.transform = '' }
      btn.addEventListener('mousemove', onMove)
      btn.addEventListener('mouseleave', onLeave)
      handlers.push({ btn, onMove, onLeave })
    })
    return () => {
      handlers.forEach(({ btn, onMove, onLeave }) => {
        btn.removeEventListener('mousemove', onMove)
        btn.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])

  return (
    <>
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
