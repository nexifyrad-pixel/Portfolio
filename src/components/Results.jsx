import { useRef } from 'react'
import { animateCounter } from '../hooks/useReveal'
import { useEffect } from 'react'

const RESULTS = [
  {
    id: 'result-card-1',
    label: 'Social Media Growth Campaign',
    img: '/metrics.jpg',
    imgAlt: 'Analytics dashboard showing social media growth metrics',
    metrics: [
      { value: 340, suffix: '%', label: 'Reach Increase', counter: true },
      { value: 18, suffix: 'K', label: 'Followers Gained', counter: true },
      { value: '8.4', suffix: '%', label: 'Engagement Rate', counter: false },
    ],
  },
  {
    id: 'result-card-2',
    label: 'Paid Ads — E-commerce Brand',
    img: '/ad_results.jpg',
    imgAlt: 'Facebook and Instagram ads campaign results',
    metrics: [
      { value: '4.8', suffix: 'x', label: 'ROAS', counter: false },
      { value: '$0.42', suffix: '', label: 'Cost Per Click', counter: false },
      { value: 312, suffix: '%', label: 'ROI', counter: true },
    ],
  },
  {
    id: 'result-card-3',
    label: 'Brand Content Strategy',
    img: '/social_creative.jpg',
    imgAlt: 'Brand social media content creative samples',
    metrics: [
      { value: 90, suffix: '+', label: 'Posts per Month', counter: true },
      { value: 3, suffix: 'x', label: 'Profile Visits', counter: true },
      { value: 100, suffix: '%', label: 'Posting Consistency', counter: true },
    ],
  },
]

function CounterMetric({ value, suffix, label, counter }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!counter) return
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animateCounter(el, parseFloat(value))
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [value, counter])

  return (
    <div className="metric">
      <div className="metric-row">
        <span className="metric-value" ref={counter ? ref : null}>
          {counter ? '0' : value}
        </span>
        {suffix && <span className="metric-unit">{suffix}</span>}
      </div>
      <span className="metric-label">{label}</span>
    </div>
  )
}

export default function Results() {
  return (
    <section className="results section" id="results">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">Results</span>
          <h2 className="section-title">
            Numbers That <span className="gradient-text">Speak</span> for Themselves
          </h2>
          <p className="section-subtitle">Real campaign outcomes from brands we've scaled.</p>
        </div>

        <div className="results-grid">
          {RESULTS.map((r) => (
            <div key={r.id} id={r.id} className="result-card glass-card reveal">
              <div className="result-label">{r.label}</div>
              <img src={r.img} alt={r.imgAlt} className="result-img" />
              <div className="result-metrics">
                {r.metrics.map((m) => (
                  <CounterMetric key={m.label} {...m} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
