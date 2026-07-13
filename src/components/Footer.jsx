export default function Footer() {
  const scrollTo = (href) => {
    const target = document.querySelector(href)
    if (!target) return
    const top = target.getBoundingClientRect().top + window.scrollY - 92
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-top">
          <a
            href="#home"
            className="nav-logo"
            id="footer-logo"
            onClick={(e) => { e.preventDefault(); scrollTo('#home') }}
            style={{ justifyContent: 'center' }}
          >
            <span className="logo-mark">N</span>
            <span className="logo-text">NEXIFYR</span>
          </a>
          <p className="footer-tagline">Content that connects. Strategy that converts.</p>
          <a href="mailto:nexifyrad@gmail.com" className="footer-email">
            nexifyrad@gmail.com
          </a>
        </div>

        <div className="footer-bottom">
          <span>© 2025 Nexifyr Digital Marketing. All rights reserved.</span>
          <div className="footer-links">
            <a href="https://www.instagram.com/nexifyr?utm_source=qr&igsh=MWNrZzI5ZDN4ampwZw==" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://www.facebook.com/Nexifyr" target="_blank" rel="noopener noreferrer">Facebook</a>
            {[
              { label: 'Services', href: '#services' },
              { label: 'Pricing', href: '#pricing' },
              { label: 'Contact', href: '#contact' },
            ].map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => { e.preventDefault(); scrollTo(l.href) }}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
