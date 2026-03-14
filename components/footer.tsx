export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-brand">
          <a href="#" className="nav-logo">Shout <span>Unfair Tax</span></a>
          <p>An independent campaign calling for the reconsideration of the High Value Council Tax Surcharge.</p>
        </div>
        <div className="footer-links">
          <h5>The Campaign</h5>
          <ul>
            <li><a href="#what-is-it">What is the HVCTS</a></li>
            <li><a href="#concerns">Our concerns</a></li>
            <li><a href="#who-is-affected">Who is affected</a></li>
            <li><a href="#timeline">Key timeline</a></li>
          </ul>
        </div>
        <div className="footer-links">
          <h5>Take Action</h5>
          <ul>
            <li><a href="#petition">Sign the petition</a></li>
            <li><a href="#take-action">Volunteer</a></li>
            <li><a href="#take-action">Donate</a></li>
            <li><a href="mailto:info@shoutunfairtax.uk">Contact us</a></li>
          </ul>
        </div>
        <div className="footer-links">
          <h5>Resources</h5>
          <ul>
            <li><a href="#research">Research</a></li>
            <li><a href="#links">Links</a></li>
            <li><a href="#">Budget 2025 summary</a></li>
            <li><a href="#">Privacy policy</a></li>
          </ul>
        </div>
      </div>
      <div className="disclaimer">
        <p>
          This website is operated by an independent campaign and is not affiliated with any political party.
          All factual information is drawn from publicly available Government documents, HM Treasury publications,
          and the Office for Budget Responsibility. The HVCTS is subject to ongoing consultation and legislation;
          information on this site will be updated as the policy develops. This site does not constitute legal or
          financial advice. Contact:{' '}
          <a href="mailto:info@shoutunfairtax.uk">info@shoutunfairtax.uk</a>
        </p>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Shout Unfair Tax Campaign. All rights reserved.</p>
        <p>Registered campaign — Electoral Commission compliant</p>
      </div>
    </footer>
  )
}
