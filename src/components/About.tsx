import './About.css'

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="section-inner about__grid">
        <div className="about__media" aria-label="Photo placeholder for Maria">
          <div className="media-placeholder">
            <span>
              Photo of Maria
              <br />
              public/images/
            </span>
          </div>
        </div>

        <div className="about__copy">
          <p className="eyebrow">My Story</p>
          <h2 className="section-title" id="about-title">
            About Maria
          </h2>
          <p className="about__text">
            Maria Birco is a health and wellness coach focused on gut health,
            mindful movement, and body transformation — helping people return to
            themselves through everyday habits.
          </p>
          <p className="placeholder-note">
            Full story copy coming soon. Replace this placeholder when the
            approved About text is ready.
          </p>
        </div>
      </div>
    </section>
  )
}
