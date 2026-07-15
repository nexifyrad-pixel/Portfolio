import { Search, Map, Palette, Megaphone, BarChart2 } from 'lucide-react'

// Process — replaces the Results section.
// Shows HOW Nexifyr works step-by-step. No fake numbers, all real description.

const STEPS = [
  {
    num: '01',
    icon: <Search className="lucide-icon" strokeWidth={1.5} />,
    title: 'Discovery & Brand Audit',
    body:
      'We start by understanding your brand, audience, and goals before a single post is planned. This includes a review of your current social presence and competitor landscape.',
  },
  {
    num: '02',
    icon: <Map className="lucide-icon" strokeWidth={1.5} />,
    title: 'Strategy & Content Plan',
    body:
      'Based on your goals, we build a month-by-month content calendar with themes, formats, and posting cadence. Strategy always comes first, and content creation follows.',
  },
  {
    num: '03',
    icon: <Palette className="lucide-icon" strokeWidth={1.5} />,
    title: 'Design, Copy & Creation',
    body:
      'Our team produces brand-specific graphics, reels, and captions. Every piece is crafted to match your identity, not adapted from a generic template.',
  },
  {
    num: '04',
    icon: <Megaphone className="lucide-icon" strokeWidth={1.5} />,
    title: 'Publishing & Ad Execution',
    body:
      'We manage all scheduling and publishing across Instagram and Facebook, and run targeted paid campaigns with complete spend transparency.',
  },
  {
    num: '05',
    icon: <BarChart2 className="lucide-icon" strokeWidth={1.5} />,
    title: 'Reporting & Iteration',
    body:
      'Regular performance reports show you exactly what\'s working. We iterate content and targeting continuously to improve reach, engagement, and conversions over time.',
  },
]

export default function Process() {
  return (
    <section className="process section" id="process">
      <div className="container">
        <div className="section-header reveal-blur">
          <h2 className="section-title">
            A Process Built for <span className="gradient-text">Consistent Growth</span>
          </h2>
          <p className="section-subtitle">
            From first call to ongoing campaigns, here is exactly what working with Nexifyr looks like.
          </p>
        </div>

        <div className="process-grid">
          {STEPS.map((step, i) => (
            <div key={step.num} className="process-step glass-card reveal" id={`step-${step.num}`}>
              <div className="process-step-header">
                <span className="process-num">{step.num}</span>
                <span className="process-icon">{step.icon}</span>
              </div>
              <h3 className="process-title">{step.title}</h3>
              <p className="process-body">{step.body}</p>
              {i < STEPS.length - 1 && (
                <div className="process-connector" aria-hidden="true">
                  <svg width="12" height="24" viewBox="0 0 12 24" fill="none">
                    <path d="M6 0v16M2 12l4 8 4-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
