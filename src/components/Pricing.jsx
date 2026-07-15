import { Image, Clapperboard, Calendar, PenTool, BarChart2, Map, Smartphone, RefreshCw, Palette } from 'lucide-react'

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: '7,000',
    tagline: 'For new businesses getting started on social media',
    featured: false,
    platforms: ['Instagram'],
    analytics: 'On request',
    features: [
      { text: '10 poster designs', icon: <Image className="lucide-icon" strokeWidth={1.5} size={18} /> },
      { text: '5 reels / month', icon: <Clapperboard className="lucide-icon" strokeWidth={1.5} size={18} /> },
      { text: '15 total posts / month', icon: <Calendar className="lucide-icon" strokeWidth={1.5} size={18} /> },
      { text: 'Captions & hashtags', icon: <PenTool className="lucide-icon" strokeWidth={1.5} size={18} /> },
      { text: '1 platform: Instagram', icon: <Smartphone className="lucide-icon" strokeWidth={1.5} size={18} /> },
    ],
    cta: 'Get Started',
  },
  {
    id: 'standard',
    name: 'Standard',
    price: '15,000',
    tagline: 'For growing brands wanting consistent quality content',
    featured: true,
    platforms: ['Instagram', 'Facebook'],
    analytics: 'Monthly analytics report',
    features: [
      { text: '10 poster designs', icon: <Image className="lucide-icon" strokeWidth={1.5} size={18} /> },
      { text: '8 reels / month', icon: <Clapperboard className="lucide-icon" strokeWidth={1.5} size={18} /> },
      { text: '18 total posts / month', icon: <Calendar className="lucide-icon" strokeWidth={1.5} size={18} /> },
      { text: 'Captions & hashtags', icon: <PenTool className="lucide-icon" strokeWidth={1.5} size={18} /> },
      { text: 'Monthly analytics report', icon: <BarChart2 className="lucide-icon" strokeWidth={1.5} size={18} /> },
      { text: '2 platforms: Instagram & Facebook', icon: <Smartphone className="lucide-icon" strokeWidth={1.5} size={18} /> },
    ],
    cta: 'Most Popular',
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '30,000',
    tagline: 'Full-service management with strategy & analytics',
    featured: false,
    platforms: ['Instagram', 'Facebook'],
    analytics: 'Weekly analytics report',
    features: [
      { text: '17 poster designs', icon: <Image className="lucide-icon" strokeWidth={1.5} size={18} /> },
      { text: '13 reels / month', icon: <Clapperboard className="lucide-icon" strokeWidth={1.5} size={18} /> },
      { text: '30 total posts / month', icon: <Calendar className="lucide-icon" strokeWidth={1.5} size={18} /> },
      { text: 'Captions & hashtags', icon: <PenTool className="lucide-icon" strokeWidth={1.5} size={18} /> },
      { text: 'Weekly analytics report', icon: <BarChart2 className="lucide-icon" strokeWidth={1.5} size={18} /> },
      { text: 'Content strategy included', icon: <Map className="lucide-icon" strokeWidth={1.5} size={18} /> },
      { text: '2 platforms: Instagram & Facebook', icon: <Smartphone className="lucide-icon" strokeWidth={1.5} size={18} /> },
      { text: 'Additional platform (repurposing)', icon: <RefreshCw className="lucide-icon" strokeWidth={1.5} size={18} /> },
      { text: 'Logo design included', icon: <Palette className="lucide-icon" strokeWidth={1.5} size={18} /> },
    ],
    cta: 'Go Premium',
  },
]

const ADDONS = [
  {
    id: 'extra-reel',
    label: 'Reel',
    desc: 'Editing + caption included',
    price: 'Rs. 800',
    unit: '/ reel',
    badge: null,
  },
  {
    id: 'extra-poster',
    label: 'Poster',
    desc: 'Static graphic design',
    price: 'Rs. 350',
    unit: '/ poster',
    badge: null,
  },
  {
    id: 'logo-design',
    label: 'Logo Design',
    desc: 'Brand identity mark design',
    price: 'Rs. 3,000',
    unit: '/ mo',
    badge: null,
  },
  {
    id: 'ad-campaign',
    label: 'Ad Campaign Management',
    desc: '15% of monthly ad spend',
    price: '15%',
    unit: 'of ad spend',
    badge: null,
  },
]

const TERMS = [
  'All packages include up to 2 revision rounds per design',
  'Canva Pro / Adobe tools included with no extra charge to client',
  'Ad budget is billed separately and managed transparently',
  '15% management fee applies on total monthly ad spend',
]

function scrollTo(href) {
  const target = document.querySelector(href)
  if (!target) return
  const top = target.getBoundingClientRect().top + window.scrollY - 92
  window.scrollTo({ top, behavior: 'smooth' })
}

function CheckIcon() {
  return (
    <svg className="plan-check" width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="8" fill="currentColor" opacity="0.15" />
      <path d="M5 8l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Pricing() {
  return (
    <section className="pricing section" id="pricing">
      <div className="container">

        {/* ── Header ── */}
        <div className="section-header reveal-blur">
          <h2 className="section-title">
            Social Media Management Plans
          </h2>
          <p className="section-subtitle">
            Professional content creation &amp; page handling for your brand.
            All prices exclusive of GST · Customised packages available on request.
          </p>
        </div>

        {/* ── Plan Cards ── */}
        <div className="plans-grid">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              id={`plan-${plan.id}`}
              className={`plan-card reveal${plan.featured ? ' plan-featured' : ''}`}
            >
              {plan.featured && (
                <div className="plan-popular-badge">
                  <span>★ Most Popular</span>
                </div>
              )}

              <div className="plan-header">
                <h3 className="plan-name">{plan.name}</h3>
                <p className="plan-tagline">{plan.tagline}</p>
              </div>

              <div className="plan-price-wrap">
                <span className="plan-currency">Rs.</span>
                <span className="plan-price">{plan.price}</span>
                <span className="plan-period">/ month</span>
              </div>

              <ul className="plan-features">
                {plan.features.map((f) => (
                  <li key={f.text} className="plan-feature-item">
                    <CheckIcon />
                    <span>{f.text}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`btn${plan.featured ? ' btn-primary' : ' btn-ghost'} btn-full plan-cta`}
                id={`plan-cta-${plan.id}`}
                onClick={() => scrollTo('#contact')}
              >
                {plan.featured ? '★ ' : ''}{plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* ── Add-on Services ── */}
        <div className="addons-section reveal">
          <h3 className="addons-title">Add-On Services</h3>
          <div className="addons-grid">
            {ADDONS.map((addon) => (
              <div key={addon.id} id={`addon-${addon.id}`} className="addon-card glass-card">
                <div className="addon-info">
                  <span className="addon-label">{addon.label}</span>
                  <span className="addon-desc">{addon.desc}</span>
                </div>
                <div className="addon-price-wrap">
                  <span className="addon-price">{addon.price}</span>
                  <span className="addon-unit">{addon.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Package Terms ── */}
        <div className="terms-section reveal">
          <div className="terms-card glass-card">
            <h4 className="terms-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
              </svg>
              Package Terms
            </h4>
            <ul className="terms-list">
              {TERMS.map((term) => (
                <li key={term} className="terms-item">
                  <span className="terms-dot" />
                  {term}
                </li>
              ))}
            </ul>
            <div className="terms-footer">
              <span>All prices are exclusive of GST</span>
              <span className="terms-dot-sep">·</span>
              <span>Customised packages available on request</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
