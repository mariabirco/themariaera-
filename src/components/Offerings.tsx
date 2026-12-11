import './Offerings.css'

const offerings = [
  {
    title: 'Discovery Call',
    detail:
      'A free 20-minute conversation to share what brings you here, ask questions, and see if working together feels right.',
  },
  {
    title: 'Return to Center',
    detail:
      'An eight-week coaching program focused on gut health, body transformation, and everyday self-care. Details coming soon.',
  },
  {
    title: 'Ongoing Support',
    detail:
      'Placeholder for continued coaching after the program. Offer structure and timing to be confirmed.',
  },
]

export function Offerings() {
  return (
    <section
      className="section offerings"
      id="work-with-me"
      aria-labelledby="offerings-title"
    >
      <div className="section-inner">
        <p className="eyebrow">Work With Me</p>
        <h2 className="section-title" id="offerings-title">
          Coaching offerings
        </h2>
        <p className="section-lead">
          Simple ways to begin. No prices listed yet — replace these placeholders
          when offers are ready to publish.
        </p>

        <ul className="offerings__list">
          {offerings.map((offering) => (
            <li className="offerings__item" key={offering.title}>
              <h3 className="offerings__name">{offering.title}</h3>
              <p className="offerings__copy">{offering.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
