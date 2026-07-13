const REASONS = [
  { icon: '🎯', text: 'Every post is designed to reflect your specific brand identity — not a generic template.' },
  { icon: '📈', text: 'We plan for growth, not just publish — content strategy comes before content creation.' },
  { icon: '🤝', text: 'One team owns design, copy, and ad management, so nothing falls between the cracks.' },
  { icon: '📊', text: 'Regular, transparent reporting so you always know what\'s working.' },
  { icon: '⚡', text: 'Flexible plans that scale as your business grows.' },
]

export default function WhyUs() {
  return (
    <section className="section" id="why-us">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">Why Work With Us</span>
          <h2 className="section-title">
            The Nexifyr <span className="gradient-text">Difference</span>
          </h2>
        </div>

        <div className="why-grid">
          {REASONS.map((r, i) => (
            <div key={i} className="why-item reveal" id={`why-${i + 1}`}>
              <div className="why-line" />
              <div className="why-content">
                <span className="why-icon">{r.icon}</span>
                <p>{r.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
