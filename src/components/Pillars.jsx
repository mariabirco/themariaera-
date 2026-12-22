import Reveal from "./Reveal.jsx";
import Section from "./Section.jsx";

const BRIGHT = "#FFFDF9";

const pillars = [
  {
    name: "Wake Up",
    text: "Begin with gratitude for today. A few still minutes that belong to you, so the morning opens from thankfulness instead of hurry.",
  },
  {
    name: "Walk",
    text: "Move gently, and let the blood flow softly through the body. A walk in the open air steadies digestion and brings you back to yourself, without a workout to perform.",
  },
  {
    name: "Work",
    text: "Give yourself to the path of a goal that matters. Focused work, with real rest beside it, so achievement feels steady and the day can come down from the rush.",
  },
  {
    name: "Wonder",
    text: "Leave room for wonder. New and magical experiences, curiosity, and unhurried beauty are part of getting well. They are how a life remembers it is alive.",
  },
  {
    name: "Wellness",
    text: "Keep a wellness routine you can live inside. Good nutrition and deep sleep, practiced with kindness, so the body can restore itself day after day.",
  },
];

const radii = [
  "2.6rem 3.2rem 2.5rem 3.4rem",
  "3.3rem 2.4rem 3.2rem 2.5rem",
  "2.5rem 3.4rem 2.7rem 3.1rem",
  "3.2rem 2.6rem 3.4rem 2.4rem",
  "2.7rem 3.3rem 2.4rem 3.5rem",
];

export default function Pillars() {
  return (
    <Section id="pillars" className="band-sand" edgeFill={BRIGHT} edgeVariant={1}>
      <Reveal>
        <div className="pillars-header">
          <div className="pillars-header-copy">
            <p className="eyebrow text-navy">5Ws to Freedom</p>
            <h2 className="section-title mt-5 max-w-xl text-4xl text-navy sm:text-5xl lg:text-[3.4rem]">
              Five ways back to yourself.
            </h2>
          </div>
          <p className="pillars-aside">
            Wake, walk, work, wonder, and wellness. Five quiet practices for a body that feels free, and a life with room to breathe.
          </p>
        </div>
      </Reveal>

      <ol className="pillar-list mt-12 space-y-5 sm:mt-16 sm:space-y-6">
        {pillars.map((pillar, index) => (
          <Reveal as="li" key={pillar.name} delay={index * 70}>
            <div className="soft-card px-6 py-7 sm:px-8 sm:py-8" style={{ borderRadius: radii[index] }}>
              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-8">
                <span className="pillar-mark">{index + 1}W</span>
                <div>
                  <h3 className="section-title text-[2rem] text-navy sm:text-4xl">{pillar.name}</h3>
                  <p className="copy mt-3 max-w-2xl text-base text-navy">{pillar.text}</p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
