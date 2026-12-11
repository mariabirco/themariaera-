import './Footer.css'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__brand">The Maria Era</p>
        <p className="footer__meta">
          <a href="https://themariaera.com">themariaera.com</a>
          <span aria-hidden="true"> · </span>
          <span>Wellness coaching by Maria Birco</span>
        </p>
        <p className="footer__note">
          Coaching supports self-care habits and is not medical care or therapy.
        </p>
        <p className="footer__copy">© {year} The Maria Era</p>
      </div>
    </footer>
  )
}
