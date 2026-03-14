const bands = [
  { range: '£2m – £2.5m', label: 'Lower band', charge: '£2,500' },
  { range: '£2.5m – £3.5m', label: 'Mid band', charge: '£3,500' },
  { range: '£3.5m – £5m', label: 'Upper-mid band', charge: '£5,000' },
  { range: '£5m and above', label: 'Highest band', charge: '£7,500' },
]

export default function WhatIsIt() {
  return (
    <section id="what-is-it">
      <div className="section-inner">
        <p className="section-eyebrow">Understanding the Policy</p>
        <h2 className="section-title">What is the HVCTS?</h2>
        <div className="what-grid">
          <div className="what-content">
            <p>The High Value Council Tax Surcharge (HVCTS) was announced in the Autumn Budget on 26 November 2025. Chancellor Rachel Reeves described it as a measure to address &ldquo;longstanding imbalances&rdquo; in the property tax system.</p>
            <p>From April 2028, homeowners of residential properties in England valued at or above £2 million — based on 2026 Valuation Office Agency assessments — will pay an annual surcharge on top of their existing council tax bill.</p>
            <p>Unlike council tax, the revenue raised will go directly to central government rather than local authorities. The Government estimates the HVCTS will affect approximately 145,000 to 165,000 homeowners — fewer than 1% of properties in England.</p>
            <p>A public consultation on detailed rules, reliefs and exemptions was due in early 2026. The outcome of this consultation will significantly shape how the policy operates in practice.</p>
          </div>
          <div>
            <div className="tax-bands">
              <div className="tax-bands-header">
                <span>Property value (2026)</span>
                <span>Annual surcharge</span>
              </div>
              {bands.map((band, i) => (
                <div className={`band-row${i === bands.length - 1 ? ' last' : ''}`} key={band.range}>
                  <div>
                    <div className="band-value">{band.range}</div>
                    <div className="band-sub">{band.label}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="band-charge">{band.charge}</div>
                    <div className="band-note">per year</div>
                  </div>
                </div>
              ))}
            </div>
            <p className="tax-note">
              Rates will increase annually in line with CPI from 2029–30. Paid by the owner, not the occupier. Social housing is excluded.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
