const events = [
  {
    date: '26 November 2025',
    title: 'Budget announcement',
    text: 'Chancellor Reeves announces the HVCTS in the Autumn Budget, with headline rates and a 2028 implementation date.',
  },
  {
    date: 'Early 2026',
    title: 'Public consultation opens',
    text: 'The Government has committed to consulting on reliefs, exemptions, and complex ownership structures. This is the critical window for campaign submissions.',
  },
  {
    date: '2026',
    title: 'VOA valuation exercise',
    text: 'The Valuation Office Agency begins identifying qualifying properties above £2 million. These 2026 valuations will form the basis for charges from 2028.',
  },
  {
    date: '2026–2027',
    title: 'Finance Bill legislation',
    text: 'Detailed legislation expected to pass through Parliament. Parliamentary scrutiny and committee stages offer further opportunities to raise concerns.',
  },
  {
    date: '1 April 2028',
    title: 'HVCTS takes effect',
    text: 'First charges fall due. Rates will increase with CPI from 2029–30 onwards.',
  },
]

export default function Timeline() {
  return (
    <section id="timeline">
      <div className="section-inner">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }} className="timeline-grid">
          <div>
            <p className="section-eyebrow">Key Dates</p>
            <h2 className="section-title">How this policy is proceeding</h2>
            <p className="section-intro">
              Understanding the legislative timeline is critical to effective campaigning.
              The consultation window is the most important opportunity to influence the final shape of this policy.
            </p>
          </div>
          <div className="timeline">
            {events.map((event, i) => (
              <div className="timeline-item" key={event.date} style={i === events.length - 1 ? { marginBottom: 0 } : {}}>
                <div className="timeline-date">{event.date}</div>
                <h4>{event.title}</h4>
                <p>{event.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
