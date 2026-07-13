// FirstStory — replaces Testimonials section.
// Honest, startup-appropriate section that invites the first clients.

function scrollTo(href) {
  const target = document.querySelector(href)
  if (!target) return
  const top = target.getBoundingClientRect().top + window.scrollY - 92
  window.scrollTo({ top, behavior: 'smooth' })
}

const PROMISES = [
  { icon: '🎯', text: 'A dedicated team — not a one-person show juggling ten clients.' },
  { icon: '🤝', text: 'Direct communication with the people doing the actual work.' },
  { icon: '⚡', text: 'The focus and energy of a team that genuinely wants to prove itself.' },
  { icon: '💡', text: 'Fresh ideas, not recycled playbooks from five years ago.' },
]

export default function FirstStory() {
  return (
    <section className="first-story section" id="first-story">
      <div className="container">
        <div className="first-story-inner glass-card reveal">

          <div className="first-story-badge">
            <span className="badge-dot" />
            Now Taking Early Clients
          </div>

          <h2 className="section-title" style={{ maxWidth: '640px', margin: '0 auto 1rem' }}>
            Be the Brand We Build Our{' '}
            <span className="gradient-text">First Success Story</span> Around
          </h2>

          <p className="first-story-sub">
            We're a new agency — and that's a feature, not a bug. Early clients get our undivided
            attention, founder-level involvement, and pricing that reflects where we both are right now.
            As you grow, we grow. That's the deal.
          </p>

          <div className="first-story-promises">
            {PROMISES.map((p) => (
              <div key={p.text} className="promise-item">
                <span className="promise-icon">{p.icon}</span>
                <p>{p.text}</p>
              </div>
            ))}
          </div>

          <div className="first-story-actions">
            <button
              className="btn btn-primary"
              id="first-story-cta"
              onClick={() => scrollTo('#contact')}
            >
              Claim Your Free Consultation
            </button>
            <a href="mailto:nexifyrad@gmail.com" className="btn btn-ghost" id="first-story-email">
              nexifyrad@gmail.com
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}
