import { Rocket, TrendingUp, Lock, Lightbulb } from 'lucide-react'

// FirstStory — replaces Testimonials section.
// This is the "why us as an agency" positioning, emphasizing the benefits of a fresh team.

function scrollTo(href) {
  const target = document.querySelector(href)
  if (!target) return
  const top = target.getBoundingClientRect().top + window.scrollY - 92
  window.scrollTo({ top, behavior: 'smooth' })
}

const PROMISES = [
  { icon: <Rocket className="lucide-icon" strokeWidth={1.5} size={20} />, text: 'A dedicated team, not a one-person show juggling ten clients.' },
  { icon: <TrendingUp className="lucide-icon" strokeWidth={1.5} size={20} />, text: 'We actually run the campaigns we design, ensuring alignment.' },
  { icon: <Lock className="lucide-icon" strokeWidth={1.5} size={20} />, text: 'Full ownership of strategy from the first draft to final report.' },
  { icon: <Lightbulb className="lucide-icon" strokeWidth={1.5} size={20} />, text: 'Fresh ideas, not recycled playbooks from five years ago.' },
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
            We're a new agency, and that's a feature, not a bug. Early clients get our undivided
            attention, our best ideas, and our deepest commitment. You're not ticket #402 in a
            helpdesk system; you are our priority. That's the deal.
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
