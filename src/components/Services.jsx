const SERVICES = [
  {
    num: '01', id: 'service-content', title: 'Content Creation',
    items: ['Custom posters & static graphics', 'Brand-tailored reels', 'Scroll-stopping visuals for social'],
    icon: (
      <svg className="service-svg" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="10" width="36" height="28" rx="4" stroke="currentColor" strokeWidth="2.5"/>
        <path d="M6 18h36M16 10v8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        <rect x="12" y="24" width="10" height="8" rx="2" fill="currentColor" opacity="0.3"/>
        <path d="M28 26h8M28 30h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    num: '02', id: 'service-captions', title: 'Captions & Hashtags',
    items: ['Brand-toned captions', 'Hashtag strategy for discoverability', 'Consistent voice & tone'],
    icon: (
      <svg className="service-svg" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 14h28M10 21h20M10 28h24M10 35h16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="38" cy="35" r="6" fill="currentColor" opacity="0.2" stroke="currentColor" strokeWidth="2"/>
        <path d="M36 35h4M38 33v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    num: '03', id: 'service-strategy', title: 'Content Strategy',
    items: ['Goal-driven content planning', 'Audience research & profiling', 'Competitive landscape analysis'],
    icon: (
      <svg className="service-svg" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 36 L18 24 L26 30 L36 16 L44 20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="18" cy="24" r="3" fill="currentColor" opacity="0.5"/>
        <circle cx="26" cy="30" r="3" fill="currentColor" opacity="0.5"/>
        <circle cx="36" cy="16" r="3" fill="currentColor" opacity="0.5"/>
      </svg>
    )
  },
  {
    num: '04', id: 'service-analytics', title: 'Analytics & Reporting',
    items: ['Consistent posting rhythm', 'Regular performance reports', 'Clear insight into what\'s working'],
    icon: (
      <svg className="service-svg" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="36" height="36" rx="4" stroke="currentColor" strokeWidth="2.5"/>
        <rect x="12" y="26" width="5" height="10" rx="1" fill="currentColor" opacity="0.6"/>
        <rect x="21" y="20" width="5" height="16" rx="1" fill="currentColor" opacity="0.6"/>
        <rect x="30" y="14" width="5" height="22" rx="1" fill="currentColor" opacity="0.6"/>
      </svg>
    )
  },
  {
    num: '05', id: 'service-platforms', title: 'Multi-Platform Management',
    items: ['Instagram & Facebook handling', 'Content repurposed across platforms', 'Unified brand presence'],
    icon: (
      <svg className="service-svg" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="2.5"/>
        <rect x="26" y="4" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="2.5"/>
        <rect x="4" y="26" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="2.5"/>
        <rect x="26" y="26" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="2.5"/>
      </svg>
    )
  },
  {
    num: '06', id: 'service-ads', title: 'Ad Campaign Management',
    items: ['Targeted paid campaigns', 'Transparent spend & visibility', 'Conversion-optimised creatives'],
    featured: true,
    icon: (
      <svg className="service-svg" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 8 L40 14 L40 28 C40 36 24 44 24 44 C24 44 8 36 8 28 L8 14 Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
        <path d="M18 24l4 4 8-8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
]

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">What We Do</span>
          <h2 className="section-title">
            Everything Your Brand Needs to{' '}
            <span className="gradient-text">Dominate</span> Online
          </h2>
          <p className="section-subtitle">
            Six pillars of performance-driven digital marketing, all under one roof.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((svc) => (
            <div
              key={svc.id}
              id={svc.id}
              className={`service-card glass-card reveal${svc.featured ? ' featured-service' : ''}`}
            >
              <div className="service-number">{svc.num}</div>
              {svc.featured && <span className="featured-badge">Most Popular</span>}
              <div className="service-icon-wrap">{svc.icon}</div>
              <h3 className="service-title">{svc.title}</h3>
              <ul className="service-list">
                {svc.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
