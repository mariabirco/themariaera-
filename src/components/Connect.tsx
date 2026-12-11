import './Connect.css'

export function Connect() {
  return (
    <section className="section connect" id="connect" aria-labelledby="connect-title">
      <div className="section-inner section-inner--narrow connect__inner">
        <p className="eyebrow">Connect</p>
        <h2 className="section-title" id="connect-title">
          Book a discovery call
        </h2>
        <p className="section-lead">
          Start with a free 20-minute discovery call. Booking link coming soon —
          reach out by email in the meantime.
        </p>

        <div className="connect__actions">
          <a className="cta" href="mailto:mariabirco@gmail.com">
            Email Maria
          </a>
        </div>

        <p className="connect__email">
          <a href="mailto:mariabirco@gmail.com">mariabirco@gmail.com</a>
        </p>
        <p className="placeholder-note connect__booking-note">
          Calendar booking URL placeholder — wire the primary CTA here when the
          scheduler is live.
        </p>
      </div>
    </section>
  )
}
