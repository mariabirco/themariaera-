import './Pillars.css'

const pillars = [
  {
    name: 'Wake Up',
    description:
      'Begin the day with intention — a quiet moment of gratitude before the world rushes in.',
  },
  {
    name: 'Walk',
    description:
      'Move your body, breathe fresh air, and come back to presence one step at a time.',
  },
  {
    name: 'Work',
    description:
      'Show up for your purpose with focus, heart, and steady consistency.',
  },
  {
    name: 'Wellness',
    description:
      'Care for the whole self — body, mind, and spirit — in small, repeatable ways.',
  },
  {
    name: 'Wonder',
    description:
      'Make space for awe, gratitude, and the quiet beauty in ordinary moments.',
  },
]

export function Pillars() {
  return (
    <section className="section pillars" id="pillars" aria-labelledby="pillars-title">
      <div className="section-inner">
        <p className="eyebrow">Daily rhythm</p>
        <h2 className="section-title" id="pillars-title">
          5W to Freedom
        </h2>
        <p className="section-lead">
          Five simple practices. One grounded day. Edit each description as the
          framework grows with you.
        </p>

        <ol className="pillars__list">
          {pillars.map((pillar, index) => (
            <li className="pillars__item" key={pillar.name}>
              <span className="pillars__index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="pillars__name">{pillar.name}</h3>
                <p className="pillars__copy">{pillar.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
