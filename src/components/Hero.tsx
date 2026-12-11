import './Hero.css'

export function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero__photo" aria-hidden="true">
        <div className="hero__photo-frame">
          <span>Hero photo</span>
          <span className="hero__photo-hint">Add image to public/images/</span>
        </div>
      </div>

      <div className="hero__content">
        <p className="hero__brand">THE MARIA ERA</p>
        <h1 className="hero__title">Return to center.</h1>
        <p className="hero__lead">
          Gut health and body transformation coaching — gentle habits, mindful
          movement, and a more intentional relationship with yourself.
        </p>
        <a className="cta cta--gold" href="#connect">
          Book a free discovery call
        </a>
      </div>
    </header>
  )
}
