const CARDS = [
  { icon: '🎯', title: 'Strategy-First', body: 'Content strategy comes before content creation. We plan for growth, not just publishing.', offset: false },
  { icon: '🎨', title: 'Brand-Specific Design', body: 'Every post reflects your specific brand identity — not a generic template.', offset: true },
  { icon: '📊', title: 'Transparent Reporting', body: 'Regular, clear reports so you always know what\'s working and what\'s being improved.', offset: false },
  { icon: '⚡', title: 'Scalable Plans', body: 'Flexible packages that grow as your business grows — no lock-in, no surprises.', offset: true },
]

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-text reveal">
            <span className="section-tag">About Nexifyr</span>
            <h2 className="section-title">One Team. Full Ownership. Real Results.</h2>
            <p className="section-body">
              We handle the content and the campaigns — you focus on running the business.
              Nexifyr is a full-service digital marketing team built for growing brands that want
              consistency, quality, and accountability without the chaos of managing multiple vendors.
            </p>
            <p className="section-body">
              From designing your posts to running your ads, we operate as an extension of your
              team — not a freelance patchwork.
            </p>
            <a href="mailto:nexifyrad@gmail.com" className="btn btn-primary" id="about-email-btn">
              nexifyrad@gmail.com
            </a>
          </div>

          <div className="about-visual reveal">
            {CARDS.map((card) => (
              <div key={card.title} className={`about-card glass-card${card.offset ? ' offset' : ''}`}>
                <div className="about-icon">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
