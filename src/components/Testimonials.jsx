import { useState, useEffect, useRef } from 'react'
import { Star } from 'lucide-react'

const TESTIMONIALS = [
  {
    stars: 5,
    text: '"Nexifyr completely transformed our Instagram presence. Our followers doubled in 3 months and the quality of content is unlike anything we had before."',
    name: 'Ravi K.',
    role: 'Founder, RK Apparel',
    initials: 'R',
    avatarGrad: 'linear-gradient(135deg, #7c3aed, #2563eb)',
  },
  {
    stars: 5,
    text: '"The ad campaigns they ran for us were incredibly efficient. We saw a 4x return on ad spend within the first month. Highly recommend!"',
    name: 'Priya S.',
    role: 'CEO, Bloom Skincare',
    initials: 'P',
    avatarGrad: 'linear-gradient(135deg, #059669, #0d9488)',
  },
  {
    stars: 5,
    text: '"What I love most is the transparency. Every week I know exactly what was posted, what performed, and what we\'re doing next. True professionals."',
    name: 'Arjun M.',
    role: 'Director, AM Interiors',
    initials: 'A',
    avatarGrad: 'linear-gradient(135deg, #dc2626, #ea580c)',
  },
  {
    stars: 5,
    text: '"Working with Nexifyr feels like having an in-house marketing team. They understand the brand deeply and every piece of content shows it."',
    name: 'Sneha R.',
    role: 'Owner, Spice Route Café',
    initials: 'S',
    avatarGrad: 'linear-gradient(135deg, #7c3aed, #c026d3)',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const trackRef = useRef(null)
  const intervalRef = useRef(null)
  const touchStartX = useRef(0)

  const getOffset = (idx) => {
    const track = trackRef.current
    if (!track) return 0
    const card = track.querySelector('.testimonial-card')
    if (!card) return 0
    const gap = 24
    return (card.offsetWidth + gap) * idx
  }

  const goTo = (idx) => {
    setCurrent(idx)
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(-${getOffset(idx)}px)`
    }
  }

  const next = () => goTo((current + 1) % TESTIMONIALS.length)

  const startAuto = () => {
    intervalRef.current = setInterval(() => {
      setCurrent((c) => {
        const next = (c + 1) % TESTIMONIALS.length
        if (trackRef.current) {
          const card = trackRef.current.querySelector('.testimonial-card')
          if (card) {
            const gap = 24
            trackRef.current.style.transform = `translateX(-${(card.offsetWidth + gap) * next}px)`
          }
        }
        return next
      })
    }, 4500)
  }
  const stopAuto = () => clearInterval(intervalRef.current)

  useEffect(() => {
    startAuto()
    const handleResize = () => goTo(current)
    window.addEventListener('resize', handleResize)
    return () => {
      stopAuto()
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const handleTouchStart = (e) => { touchStartX.current = e.touches[0].clientX }
  const handleTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) {
      stopAuto()
      if (diff > 0) goTo(Math.min(current + 1, TESTIMONIALS.length - 1))
      else goTo(Math.max(current - 1, 0))
      startAuto()
    }
  }

  return (
    <section className="testimonials section" id="testimonials">
      <div className="container">
        <div className="section-header reveal-blur">
          <h2 className="section-title">
            What Our <span className="gradient-text">Clients</span> Say
          </h2>
        </div>

        <div
          className="testimonials-wrapper"
          onMouseEnter={stopAuto}
          onMouseLeave={startAuto}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="testimonials-track" ref={trackRef}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="testimonial-card glass-card">
                <div className="stars">
                  {Array.from({ length: t.stars }).map((_, idx) => (
                    <Star key={idx} className="lucide-star" size={14} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">
                  <div
                    className="author-avatar"
                    style={{ background: t.avatarGrad }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="testimonials-nav">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              id={`t-dot-${i}`}
              className={`t-dot${current === i ? ' active' : ''}`}
              onClick={() => { stopAuto(); goTo(i); startAuto() }}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
