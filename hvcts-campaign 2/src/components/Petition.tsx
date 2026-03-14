'use client'

import { useState } from 'react'

export default function Petition() {
  const [submitted, setSubmitted] = useState(false)
  const [sigCount, setSigCount] = useState(4217)
  const [form, setForm] = useState({
    fname: '', lname: '', email: '', postcode: '', capacity: '', consent: false,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const target = e.target as HTMLInputElement
    setForm(prev => ({
      ...prev,
      [target.name]: target.type === 'checkbox' ? target.checked : target.value,
    }))
  }

  const handleSubmit = () => {
    if (!form.fname || !form.email) { alert('Please enter your name and email address.'); return }
    if (!form.consent) { alert('Please consent to being contacted about this campaign.'); return }
    setSigCount(c => c + 1)
    setSubmitted(true)
  }

  const shareTwitter = () => {
    const url = encodeURIComponent(window.location.href)
    const text = encodeURIComponent("I've signed the open letter against the HVCTS — the new annual mansion tax on homes worth £2m+. Find out more and add your name:")
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank')
  }

  const shareFacebook = () => {
    const url = encodeURIComponent(window.location.href)
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank')
  }

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href).then(() => alert('Campaign link copied to clipboard.'))
  }

  return (
    <section id="petition" className="petition-section">
      <div className="petition-inner">
        <p className="section-eyebrow">Add Your Name</p>
        <h2 className="section-title">Sign the open letter</h2>
        <p className="section-intro">
          We are calling on the Chancellor and the Treasury to pause implementation, revisit the threshold,
          and establish robust, independently assessed exemptions before the HVCTS becomes law.
        </p>

        {!submitted ? (
          <div className="petition-form">
            <div className="form-row">
              <div className="form-group">
                <label>First name</label>
                <input name="fname" type="text" placeholder="Your first name" value={form.fname} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Last name</label>
                <input name="lname" type="text" placeholder="Your last name" value={form.lname} onChange={handleChange} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Email address</label>
                <input name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Postcode</label>
                <input name="postcode" type="text" placeholder="e.g. SW1A 1AA" value={form.postcode} onChange={handleChange} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>I am signing as</label>
                <select name="capacity" value={form.capacity} onChange={handleChange}>
                  <option value="">Select…</option>
                  <option>An affected homeowner</option>
                  <option>A concerned resident</option>
                  <option>A property professional</option>
                  <option>A legal or financial adviser</option>
                  <option>A concerned citizen</option>
                </select>
              </div>
            </div>
            <div className="form-check">
              <input type="checkbox" id="consent" name="consent" checked={form.consent} onChange={handleChange} />
              <label htmlFor="consent">
                I consent to being contacted by this campaign about HVCTS developments and the consultation process.
                We will never share your details with third parties. <a href="#">Privacy policy</a>.
              </label>
            </div>
            <button
              className="btn-primary"
              style={{ width: '100%', padding: '1rem', fontSize: '1rem' }}
              onClick={handleSubmit}
            >
              Add my name to the open letter
            </button>
            <p className="petition-count">
              Join <strong>{sigCount.toLocaleString()}</strong> people who have already signed
            </p>
          </div>
        ) : (
          <div className="success-msg">
            ✓ Thank you — your name has been added. Please share this campaign with others who may be affected.
            <div className="success-share">
              <button onClick={shareTwitter} className="btn-secondary" style={{ fontSize: '0.82rem', padding: '0.6rem 1.2rem' }}>Share on X / Twitter</button>
              <button onClick={shareFacebook} className="btn-secondary" style={{ fontSize: '0.82rem', padding: '0.6rem 1.2rem' }}>Share on Facebook</button>
              <button onClick={copyLink} className="btn-secondary" style={{ fontSize: '0.82rem', padding: '0.6rem 1.2rem' }}>Copy link</button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
