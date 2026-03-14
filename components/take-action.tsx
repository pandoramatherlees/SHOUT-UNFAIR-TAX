'use client'

const volunteerRoles = [
  'Help with social media and outreach',
  'Research and policy monitoring',
  'Community liaison and local coordination',
  'Writing, editing, and communications',
  'Legal, financial or property expertise',
]

const donatePoints = [
  'All funds go directly to campaign activities',
  'Full financial transparency published annually',
  'No political party affiliation or funding',
  'Registered and Electoral Commission compliant',
]

const otherActions = [
  {
    num: '01',
    title: 'Write to your MP',
    text: 'A personalised letter to your constituency MP carries far more weight than a form email. We provide a template and guidance on how to make your submission as effective as possible.',
    link: 'Download template',
    href: '#',
  },
  {
    num: '02',
    title: 'Respond to the consultation',
    text: 'The 2026 public consultation is a formal government process. Individual submissions from affected homeowners are particularly valuable. We provide a briefing to help you respond.',
    link: 'Consultation briefing',
    href: '#',
  },
  {
    num: '03',
    title: 'Share this campaign',
    text: 'Many homeowners who will be affected are not yet aware of the HVCTS or the timeline. Sharing this site with neighbours, community groups and professional networks broadens our reach.',
    link: 'Copy campaign link',
    href: '#',
    onClick: true,
  },
  {
    num: '04',
    title: 'Follow the legislation',
    text: 'The Finance Bill progressing through Parliament will contain the detailed HVCTS provisions. We track committee stages, amendments, and debates and publish briefings as events develop.',
    link: 'Legislative tracker',
    href: '#',
  },
]

export default function TakeAction() {
  const copyLink = (e: React.MouseEvent) => {
    e.preventDefault()
    navigator.clipboard.writeText(window.location.href).then(() => alert('Campaign link copied to clipboard.'))
  }

  return (
    <section id="take-action" className="take-action-section">
      <div className="section-inner">
        <p className="section-eyebrow">Get Involved</p>
        <h2 className="section-title">Take Action</h2>
        <p className="section-intro">
          Signing the petition is just the start. This campaign needs your voice, your time, and your support to be effective.
        </p>

        {/* Contact hero panel */}
        <div className="take-action-hero">
          <div className="take-action-hero-text">
            <h3>Contact the Campaign</h3>
            <p>
              Get in touch with our team, ask a question, or let us know how the HVCTS will affect you.
              Your story matters — personal testimonies from affected homeowners are among the most
              powerful contributions to the consultation process.
            </p>
            <p className="email-link">
              <a href="mailto:info@shoutunfairtax.uk">info@shoutunfairtax.uk</a>
            </p>
          </div>
          <div className="take-action-ctas">
            <a href="mailto:info@shoutunfairtax.uk" className="btn-gold">Email Us Now</a>
            <a href="#petition" className="btn-outline-cream">Sign the Petition</a>
          </div>
        </div>

        {/* Volunteer + Donate */}
        <div className="action-panels">
          <div className="action-panel">
            <div className="action-panel-icon" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <h4>Volunteer with SHOUT</h4>
            <p>
              We are actively looking for volunteers to help grow this campaign. Whether you can give
              an hour a week or are able to take on a more substantial role, there is a place for you.
            </p>
            <ul>
              {volunteerRoles.map(r => <li key={r}>{r}</li>)}
            </ul>
            <a
              href="mailto:info@shoutunfairtax.uk?subject=Volunteering%20Enquiry"
              className="btn-panel-primary"
            >
              Express your interest
            </a>
          </div>
          <div className="action-panel">
            <div className="action-panel-icon" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            </div>
            <h4>Support the campaign financially</h4>
            <p>
              Running an effective campaign takes resources. Your donation helps us maintain this website,
              respond to the consultation, commission analysis, and engage with MPs and the media.
            </p>
            <ul>
              {donatePoints.map(d => <li key={d}>{d}</li>)}
            </ul>
            <a
              href="https://www.paypal.com/donate/?hosted_button_id=XXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-panel-paypal"
            >
              Donate via PayPal
            </a>
            <span className="paypal-note">Secure payment via PayPal. Every contribution counts.</span>
          </div>
        </div>

        {/* Other actions */}
        <h3 className="actions-subheading">Other ways to make a difference</h3>
        <div className="actions-grid">
          {otherActions.map((action) => (
            <a
              key={action.num}
              href={action.href}
              className="action-card"
              onClick={action.onClick ? copyLink : undefined}
            >
              <div className="action-num">{action.num}</div>
              <h3>{action.title}</h3>
              <p>{action.text}</p>
              <span className="action-link">{action.link}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
