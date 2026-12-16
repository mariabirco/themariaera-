import BookLink from "./BookLink.jsx";
import Reveal from "./Reveal.jsx";
import Section from "./Section.jsx";
import { FREE_GUIDE_HREF, PREMIUM_BOOKING_HREF, PREMIUM_BOOKING_LABEL } from "../site.js";

const NAVY = "#14213D";

const offerings = [
  {
    title: "Discovery Call",
    meta: "30 minutes, complimentary",
    text: "A calm first conversation. We talk about where you are, what your body has been asking for, and whether working together feels right.",
    points: [
      "Space to say what has not been working",
      "A clear sense of whether we are a fit",
      "A clear next step, either way",
    ],
    featured: true,
  },
  {
    title: "1:1 Gut Health & Body Transformation Coaching",
    meta: "Premium Partnership",
    bookingLabel: PREMIUM_BOOKING_LABEL,
    text: "Personal coaching shaped around your digestion, your energy, and the five pillars. We go slowly enough for the change to last.",
    points: [
      "A clear picture of what your gut needs",
      "A daily rhythm you can actually keep",
      "Support between sessions, when real life happens",
    ],
  },
  {
    title: "5Ws Essentials",
    meta: "A guided path back to center",
    text: "Start with the Return to Center Guide, built on the 5Ws: Wake Up, Walk, Work, Wonder, Wellness.",
    guide: true,
    points: [
      "The five pillars, practiced in real days",
      "Meals and rhythms chosen for your body",
      "Room to notice what is changing",
    ],
  },
];

const radii = ["2.7rem 3.3rem 2.5rem 3.2rem", "3.2rem 2.5rem 3.3rem 2.6rem", "2.5rem 3.4rem 2.6rem 3.1rem"];

export default function Coaching() {
  return (
    <Section id="coaching" className="band-ivory" edgeFill={NAVY} edgeVariant={3}>
      <Reveal>
        <p className="eyebrow text-navy">Coaching</p>
        <h2 className="section-title mt-5 max-w-xl text-4xl text-navy sm:text-5xl lg:text-[3.4rem]">
          Ways to work together.
        </h2>
        <p className="copy mt-6 max-w-xl text-base text-navy sm:text-lg">
          Every partnership begins with a conversation. The shape of the work follows what your body actually needs.
        </p>
      </Reveal>

      <ul className="mt-12 grid list-none gap-5 p-0 sm:mt-16 lg:grid-cols-3 lg:items-stretch lg:gap-6">
        {offerings.map((offering, index) => (
          <Reveal as="li" key={offering.title} delay={index * 90} className="h-full">
            <div
              className={`soft-card flex h-full flex-col px-6 py-8 sm:px-7 sm:py-10 ${offering.featured ? "soft-card-gold" : ""}`}
              style={{ borderRadius: radii[index] }}
            >
              <div className="relative flex h-full flex-col">
                <p className="pill-label">{offering.meta}</p>
                <h3 className="section-title mt-5 text-[1.85rem] leading-tight text-navy">{offering.title}</h3>
                <p className="copy mt-4 text-base text-navy">{offering.text}</p>
                {offering.featured ? (
                  <div className="mt-6 flex flex-col items-center gap-4 self-center text-center">
                    <BookLink className="btn btn-primary" />
                    <p className="quiet-note">30 minutes, complimentary</p>
                  </div>
                ) : null}
                {offering.bookingLabel ? (
                  <div className="mt-6 self-center">
                    <BookLink className="btn btn-primary" href={PREMIUM_BOOKING_HREF}>{offering.bookingLabel}</BookLink>
                  </div>
                ) : null}
                {offering.guide ? (
                  <div className="mt-6 self-center">
                    <a href={FREE_GUIDE_HREF} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                      <span className="btn-glitter" aria-hidden="true" />
                      <span className="btn-label">Claim My Free Guide</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </div>
                ) : null}
                <ul className="mt-6 space-y-3">
                  {offering.points.map((point) => (
                    <li key={point} className="copy flex gap-3 text-sm text-navy">
                      <span
                        className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-gold shadow-[0_0_8px_rgba(201,168,106,0.85)]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
