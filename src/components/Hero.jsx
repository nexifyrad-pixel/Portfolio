import { useRef } from 'react'
import { useMouseParallax } from '../hooks/useMouseParallax'

function scrollTo(href) {
  const target = document.querySelector(href)
  if (!target) return
  const top = target.getBoundingClientRect().top + window.scrollY - 92
  window.scrollTo({ top, behavior: 'smooth' })
}

export default function Hero() {
  const heroRef = useRef(null)

  // Writes smoothly lerped --mx / --my CSS vars onto heroRef element.
  // Children use calc(var(--mx) * <depth>px) for parallax at different depths.
  useMouseParallax(heroRef, 0.06)

  return (
    <section className="hero" id="home" ref={heroRef}>

      {/* ── Background layer ── */}
      <div className="hero-bg" aria-hidden="true">
        {/* Static photo */}
        <img src="/hero_bg.jpg" alt="" className="hero-bg-img" />

        {/* Dark gradient fade to page */}
        <div className="hero-overlay" />

        {/* Cursor spotlight — follows mouse via CSS vars */}
        <div className="hero-spotlight" />

        {/* Parallax blobs — each at a different depth */}
        <div className="blob blob-1 parallax-blob" style={{ '--depth': -60 }} />
        <div className="blob blob-2 parallax-blob" style={{ '--depth': 80 }} />
        <div className="blob blob-3 parallax-blob" style={{ '--depth': -40 }} />
        <div className="blob blob-extra parallax-blob" style={{ '--depth': 50 }} />
      </div>

      {/* ── Content ── */}
      <div className="hero-content container">
        <div className="hero-badge reveal-blur">
          <span className="badge-dot" />
          Digital Marketing Agency
        </div>

        <h1 className="hero-title reveal-blur">
          Content that<br />
          <span className="gradient-text">connects.</span><br />
          Strategy that<br />
          <span className="gradient-text">converts.</span>
        </h1>

        <p className="hero-subtitle reveal-blur">
          Nexifyr helps growing businesses build a consistent, professional presence on
          social media by combining design, strategy, and paid growth under one accountable team.
          We handle the content and the campaigns; you focus on running the business.
        </p>

        <div className="hero-actions reveal-blur">
          <button
            className="btn btn-primary"
            id="hero-cta-primary"
            onClick={() => scrollTo('#contact')}
          >
            Get Free Consultation
          </button>
          <button
            className="btn btn-ghost"
            id="hero-cta-secondary"
            onClick={() => scrollTo('#services')}
          >
            <span>Explore Services</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div className="scroll-indicator" aria-hidden="true">
        <span className="scroll-line" />
        <span className="scroll-text">Scroll</span>
      </div>
    </section>
  )
}
