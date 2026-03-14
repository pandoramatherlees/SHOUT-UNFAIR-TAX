const affected = [
  {
    title: 'Long-term homeowners',
    text: 'Families who bought at lower prices 20–30 years ago and have seen valuations rise due to market forces beyond their control — not new wealth.',
  },
  {
    title: 'Retirees on fixed incomes',
    text: 'Pensioners whose primary or sole asset is their home. An annual charge of £2,500+ could represent a significant proportion of their disposable income.',
  },
  {
    title: 'Rural and farm properties',
    text: 'Farmhouses and rural properties with land may be captured by the threshold, yet generate no corresponding cash income from which to pay the surcharge.',
  },
  {
    title: 'Tied accommodation',
    text: 'Employees whose occupation requires them to live in high-value properties — such as certain clergy, staff, or heritage custodians — face an uncertain position.',
  },
]

export default function WhoIsAffected() {
  return (
    <section id="who-is-affected">
      <div className="section-inner">
        <p className="section-eyebrow">Real Impact</p>
        <h2 className="section-title">Who will be affected</h2>
        <p className="section-intro">
          The Government&rsquo;s framing presents this as a tax on the wealthy few. In practice, the picture is considerably more complex.
        </p>
        <div className="affected-grid">
          {affected.map((a) => (
            <div className="affected-card" key={a.title}>
              <h4>{a.title}</h4>
              <p>{a.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
