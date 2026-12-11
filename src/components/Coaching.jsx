/*
  Work with me. Edit a card, add one, or delete one.
  Each object in the list becomes a card. `points` is optional.
*/

const offerings = [
  {
    title: "Discovery Call",
    meta: "30 minutes · complimentary",
    text: "A calm first conversation. We talk about where you are, what your body has been asking for, and whether working together feels right.",
    points: [
      "Space to say what has not been working",
      "A clear sense of whether we are a fit",
      "A clear next step, either way",
    ],
  },
  {
    title: "1:1 Gut Health & Body Transformation Coaching",
    meta: "Private partnership",
    text: "Personal coaching shaped around your digestion, your energy, and the five pillars. We go slowly enough for the change to last.",
    points: [
      "A clear picture of what your gut needs",
      "A daily rhythm you can actually keep",
      "Support between sessions, when real life happens",
    ],
  },
  {
    title: "The 5W Season",
    meta: "A shorter guided season",
    text: "A shorter season built on wake, walk, work, wellness, and wonder — for anyone ready to begin with structure, care, and a calmer gut.",
    points: [
      "The five pillars, practiced in real days",
      "Meals and rhythms chosen for your body",
      "Room to notice what is changing",
    ],
  },
];

export default function Coaching() {
  return (
    <section id="coaching" className="border-t border-gold/40 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl py-20 sm:py-28">
        <div className="max-w-2xl">
          <p className="text-[0.68rem] font-medium tracking-[0.38em] text-navy sm:text-xs">
            COACHING
          </p>
          <h2 className="mt-5 text-3xl font-light leading-[1.12] tracking-[-0.02em] text-balance text-navy sm:text-4xl lg:text-5xl">
            Ways to work together.
          </h2>
          <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-navy sm:text-lg">
            Every partnership begins with a conversation. The shape of the work
            follows what your body actually needs.
          </p>
        </div>

        <ul className="mt-14 grid gap-5 sm:mt-16 lg:grid-cols-3 lg:gap-6">
          {offerings.map((offering) => (
            <li
              key={offering.title}
              className="flex flex-col border border-gold/50 px-6 py-8 sm:px-8 sm:py-10"
            >
              <p className="text-[0.68rem] font-medium tracking-[0.22em] text-navy">
                {offering.meta}
              </p>
              <h3 className="mt-4 text-2xl font-light leading-snug tracking-[-0.02em] text-navy">
                {offering.title}
              </h3>
              <p className="mt-4 text-base font-light leading-relaxed text-navy">
                {offering.text}
              </p>
              {offering.points ? (
                <ul className="mt-6 space-y-3">
                  {offering.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm font-light leading-relaxed text-navy">
                      <span
                        className="mt-[0.45rem] size-1.5 shrink-0 rotate-45 bg-gold"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
