import Image from 'next/image'

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-inner">
        <div className="hero-eyebrow">Campaign Against the HVCTS</div>
        <h1>
          A new annual<br />
          <em>&ldquo;Mansion Tax&rdquo;</em><br />
          on your <em>home.</em><br />
          Not your income.
        </h1>
        <p className="hero-lead">
          The High Value Council Tax Surcharge imposes an annual levy of up to £7,500
          on homeowners in England — based on 2026 property valuations. We believe this
          policy is poorly designed, unfair in its application, and harmful to established communities.
        </p>
        <div className="hero-actions">
          <a href="#petition" className="btn-primary">Sign the Petition</a>
          <a href="#take-action" className="btn-primary" style={{ background: 'var(--gold)', color: 'var(--navy)' }}>
            Take Action
          </a>
          <a href="#what-is-it" className="btn-secondary">Read the Facts</a>
        </div>
        <div className="hero-stats">
          {[
            { number: '£7,500', label: 'Maximum annual charge' },
            { number: '165,000', label: 'Homeowners affected' },
            { number: 'Apr 2028', label: 'Planned introduction' },
            { number: '£2m', label: 'Threshold — 2026 values' },
          ].map((stat) => (
            <div className="stat-item" key={stat.label}>
              <span className="stat-number">{stat.number}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
      <Image
        src="/images/english-homes.jpg"
        alt="English homes — typical properties affected by the HVCTS"
        className="hero-image"
        width={200}
        height={260}
        style={{ objectFit: 'cover' }}
        priority
      />
    </section>
  )
}
