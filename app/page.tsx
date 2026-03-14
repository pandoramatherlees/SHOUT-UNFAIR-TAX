import Nav from '@/components/nav'
import Hero from '@/components/hero'
import WhatIsIt from '@/components/what-is-it'
import Concerns from '@/components/concerns'
import WhoIsAffected from '@/components/who-is-affected'
import Timeline from '@/components/timeline'
import Petition from '@/components/petition'
import TakeAction from '@/components/take-action'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <>
      <Nav />

      <Hero />

      {/* Intro band */}
      <div className="intro-band">
        <p>
          This campaign calls on the Government to{' '}
          <strong>suspend the HVCTS consultation, reconsider the threshold, and establish robust exemptions</strong>{' '}
          before any legislation proceeds.
        </p>
      </div>

      <WhatIsIt />
      <Concerns />
      <WhoIsAffected />

      {/* Pullout quote */}
      <div className="pullout">
        <blockquote>
          &ldquo;The term &lsquo;mansion tax&rsquo; implies lavish properties owned by the ultra-wealthy.
          In reality, many homes caught by the £2 million threshold are far from grand estates —
          they are ordinary family homes in parts of London where prices have simply risen.&rdquo;
        </blockquote>
        <cite>Chan Neill Solicitors, Property Law Analysis, December 2025</cite>
      </div>

      <Timeline />
      <Petition />
      <TakeAction />

      {/* Research */}
      <section id="research" className="placeholder-section">
        <div className="section-inner">
          <p className="section-eyebrow">Evidence Base</p>
          <h2 className="section-title">Research</h2>
          <p className="section-intro">
            Independent analysis, academic research, and expert commentary on the HVCTS and its implications.
          </p>
          <div className="placeholder-box">
            <p>Research and reports will be published here. Please check back soon.</p>
          </div>
        </div>
      </section>

      {/* Links */}
      <section id="links">
        <div className="section-inner">
          <p className="section-eyebrow">Further Reading</p>
          <h2 className="section-title">Links</h2>
          <p className="section-intro">
            Useful external resources, Government documents, and related organisations.
          </p>
          <div className="placeholder-box" style={{ background: 'var(--off-white)', border: '2px dashed var(--border)' }}>
            <p>Curated links and resources will be added here. Please check back soon.</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
