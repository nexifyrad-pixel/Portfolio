import { useState, useEffect } from 'react'
import { useTheme } from '../hooks/useTheme'
import { Sun, MoonStar } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'How We Work', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
]

export default function Navbar() {
  const { theme, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Active section highlighting
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id)
        })
      },
      { threshold: 0.4 }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (href) => {
    setMenuOpen(false)
    const target = document.querySelector(href)
    if (!target) return
    const navH = 72
    const top = target.getBoundingClientRect().top + window.scrollY - navH - 20
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
        <div className="nav-container">
          {/* Logo */}
          <a href="#home" className="nav-logo" onClick={(e) => { e.preventDefault(); scrollTo('#home') }}>
            <span className="logo-mark">N</span>
            <span className="logo-text">NEXIFYR</span>
          </a>

          {/* Desktop Nav */}
          <ul className="nav-links" id="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <button
                  className={`nav-link${activeSection === item.href.slice(1) ? ' active' : ''}`}
                  onClick={() => scrollTo(item.href)}
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li>
              <button className="nav-link nav-cta" id="nav-cta-btn" onClick={() => scrollTo('#contact')}>
                Free Consultation
              </button>
            </li>
          </ul>

          {/* Theme Toggle */}
          <button className="theme-toggle" id="theme-toggle" onClick={toggle} aria-label="Toggle theme">
            <div className="theme-icon-wrapper">
              <Sun className={`lucide-icon icon-sun ${theme === 'dark' ? 'hidden' : 'visible'}`} size={18} strokeWidth={2} />
              <MoonStar className={`lucide-icon icon-moon ${theme === 'dark' ? 'visible' : 'hidden'}`} size={18} strokeWidth={2} />
            </div>
          </button>

          {/* Hamburger */}
          <button
            className={`hamburger${menuOpen ? ' open' : ''}`}
            id="hamburger"
            aria-label="Open menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile Nav */}
      <div className={`mobile-nav${menuOpen ? ' open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.href}
            className="nav-link"
            onClick={() => scrollTo(item.href)}
          >
            {item.label}
          </button>
        ))}
        <button className="nav-link nav-cta" onClick={() => scrollTo('#contact')}>
          Free Consultation
        </button>
      </div>
    </>
  )
}
