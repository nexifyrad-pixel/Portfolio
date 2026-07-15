import { Target, TrendingUp, Handshake, BarChart2, Zap } from 'lucide-react'

const REASONS = [
  { icon: <Target className="lucide-icon" strokeWidth={1.5} size={24} />, text: 'Every post is designed to reflect your specific brand identity, not a generic template.' },
  { icon: <TrendingUp className="lucide-icon" strokeWidth={1.5} size={24} />, text: 'We plan for growth, not just publish. Content strategy comes before content creation.' },
  { icon: <Handshake className="lucide-icon" strokeWidth={1.5} size={24} />, text: 'One team owns design, copy, and ad management, so nothing falls between the cracks.' },
  { icon: <BarChart2 className="lucide-icon" strokeWidth={1.5} size={24} />, text: 'Regular, transparent reporting so you always know what\'s working.' },
  { icon: <Zap className="lucide-icon" strokeWidth={1.5} size={24} />, text: 'Flexible plans that scale as your business grows.' },
]

export default function WhyUs() {
  return (
    <section className="section" id="why-us">
      <div className="container">
        <div className="section-header reveal-blur">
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
