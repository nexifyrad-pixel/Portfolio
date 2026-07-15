import { Target, Palette, BarChart2, Zap } from 'lucide-react'

const CARDS = [
  { icon: <Target className="lucide-icon" strokeWidth={1.5} />, title: 'Strategy-First', body: 'Content strategy comes before content creation. We plan for growth, not just publishing.', offset: false },
  { icon: <Palette className="lucide-icon" strokeWidth={1.5} />, title: 'Brand-Specific Design', body: 'Every post reflects your specific brand identity, not a generic template.', offset: true },
  { icon: <BarChart2 className="lucide-icon" strokeWidth={1.5} />, title: 'Transparent Reporting', body: 'Regular, clear reports so you always know what is working and what is being improved.', offset: false },
  { icon: <Zap className="lucide-icon" strokeWidth={1.5} />, title: 'Scalable Plans', body: 'Flexible packages that grow as your business grows: no lock-in and no surprises.', offset: true },
]

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-text reveal">
            <h2 className="section-title">One Team. Full Ownership. Real Results.</h2>
            <p className="section-body">
              We handle the content and the campaigns, so you can focus on running the business.
              Nexifyr is a full-service digital marketing team built for growing brands that want
              consistency, quality, and accountability without the chaos of managing multiple vendors.
            </p>
            <p className="section-body">
              From designing your posts to running your ads, we operate as an extension of your company,
              working with a coordinated team instead of a freelance patchwork.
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
