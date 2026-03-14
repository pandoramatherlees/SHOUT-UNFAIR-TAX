const concerns = [
  {
    icon: '⚖️',
    title: 'Asset-rich, cash-poor homeowners',
    text: 'Many affected homeowners are long-term residents or retirees who bought their properties decades ago. Rising house prices have placed them above the £2 million threshold, but they do not have corresponding liquid income to meet an annual bill of £2,500 to £7,500.',
  },
  {
    icon: '🗺️',
    title: 'A London and South East problem',
    text: 'The £2 million threshold disproportionately affects certain postcodes — particularly in London, Richmond, Esher, Pimlico and parts of the South East — where ordinary family homes have reached this valuation due to local market conditions, not exceptional wealth.',
  },
  {
    icon: '📊',
    title: 'Flawed valuation process',
    text: 'The 2026 VOA valuation exercise will be the first mass residential revaluation of its kind. The methodology, appeal process, and accuracy of these assessments remain unclear. Homeowners may find themselves in the wrong band with limited ability to challenge it effectively.',
  },
  {
    icon: '📈',
    title: 'Threshold creep over time',
    text: 'The £2 million threshold is fixed at 2026 values. As house prices rise, more properties will cross this boundary at future revaluations. Rates also increase with CPI each year. What is described as a tax on the very wealthiest risks becoming a much broader levy.',
  },
  {
    icon: '🏡',
    title: 'Market distortion',
    text: 'Buyers and sellers of properties near the £2–£3 million range already report that the HVCTS is influencing negotiations. This is creating uncertainty in the prime and near-prime property market and discouraging investment, particularly for international buyers considering the UK.',
  },
  {
    icon: '📋',
    title: 'Insufficient exemptions',
    text: 'No confirmed exemptions exist yet for estates, trusts, tied properties, or homes used in connection with employment. The consultation has yet to resolve how the charge will apply to complex ownership structures, leaving thousands of affected parties in legal uncertainty.',
  },
]

export default function Concerns() {
  return (
    <section id="concerns" className="concerns-bg">
      <div className="section-inner">
        <p className="section-eyebrow">Our Position</p>
        <h2 className="section-title">Why we oppose this tax</h2>
        <p className="section-intro">
          Our campaign does not oppose fair taxation. We oppose this specific policy on the grounds
          that it is arbitrary in design, regressive in its real-world impact, and inadequately thought through.
        </p>
        <div className="concerns-grid">
          {concerns.map((c) => (
            <div className="concern-card" key={c.title}>
              <div className="concern-icon">{c.icon}</div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
