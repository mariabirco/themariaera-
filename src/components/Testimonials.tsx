import './Testimonials.css'

export function Testimonials() {
  return (
    <section
      className="section testimonials"
      id="stories"
      aria-labelledby="testimonials-title"
    >
      <div className="section-inner section-inner--narrow">
        <p className="eyebrow">Client Stories</p>
        <h2 className="section-title" id="testimonials-title">
          Testimonials
        </h2>
        <p className="section-lead">
          Real client stories will live here once shared with permission.
        </p>
        <div className="testimonials__placeholder">
          <p className="placeholder-note">
            No testimonials yet. This section stays empty of quotes on purpose —
            add permission-based stories when they are ready.
          </p>
        </div>
      </div>
    </section>
  )
}
