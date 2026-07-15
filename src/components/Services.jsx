import { Image, Hash, Map, BarChart2, LayoutGrid, ShieldCheck } from 'lucide-react'

const SERVICES = [
  {
    num: '01', id: 'service-content', title: 'Content Creation',
    items: ['Custom posters & static graphics', 'Brand-tailored reels', 'Scroll-stopping visuals for social'],
    icon: <Image className="lucide-icon" size={32} strokeWidth={1.5} />
  },
  {
    num: '02', id: 'service-captions', title: 'Captions & Hashtags',
    items: ['Brand-toned captions', 'Hashtag strategy for discoverability', 'Consistent voice & tone'],
    icon: <Hash className="lucide-icon" size={32} strokeWidth={1.5} />
  },
  {
    num: '03', id: 'service-strategy', title: 'Content Strategy',
    items: ['Goal-driven content planning', 'Audience research & profiling', 'Competitive landscape analysis'],
    icon: <Map className="lucide-icon" size={32} strokeWidth={1.5} />
  },
  {
    num: '04', id: 'service-analytics', title: 'Analytics & Reporting',
    items: ['Consistent posting rhythm', 'Regular performance reports', 'Clear insight into what\'s working'],
    icon: <BarChart2 className="lucide-icon" size={32} strokeWidth={1.5} />
  },
  {
    num: '05', id: 'service-platforms', title: 'Multi-Platform Management',
    items: ['Instagram & Facebook handling', 'Content repurposed across platforms', 'Unified brand presence'],
    icon: <LayoutGrid className="lucide-icon" size={32} strokeWidth={1.5} />
  },
  {
    num: '06', id: 'service-ads', title: 'Ad Campaign Management',
    items: ['Targeted paid campaigns', 'Transparent spend & visibility', 'Conversion-optimised creatives'],
    featured: true,
    icon: <ShieldCheck className="lucide-icon" size={32} strokeWidth={1.5} />
  },
]

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-header reveal-blur">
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
