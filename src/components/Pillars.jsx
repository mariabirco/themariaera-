/*
  5W to Freedom. Edit a name or a description in the list below.
  The layout updates on its own.
*/

import WaveDivider from "./WaveDivider.jsx";

const pillars = [
  {
    name: "Wake Up",
    text: "Begin before the day begins. Water, a few still minutes, and a morning that is yours, so the body starts from calm instead of catching up.",
  },
  {
    name: "Walk",
    text: "Move in the open air. A daily walk keeps digestion in rhythm and brings you back into your body, without a workout to perform.",
  },
  {
    name: "Work",
    text: "Give your energy to what matters. Focused hours, with real rest around them, let the nervous system come down from the rush.",
  },
  {
    name: "Wellness",
    text: "Nourish from the inside. Meals, sleep, and gut care that feel kind: a way of eating you can live inside, season after season.",
  },
  {
    name: "Wonder",
    text: "Keep a place for joy. Curiosity, beauty, and unhurried time are part of getting well. They are how a body remembers it is alive.",
  },
];

export default function Pillars() {
  return (
    <section id="pillars">
      <WaveDivider tone="gold" path={0} />
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow text-navy">5W to Freedom</p>
          <h2 className="section-title mt-5 text-3xl text-navy sm:text-4xl lg:text-5xl">
            Five ways back to yourself.
          </h2>
          <p className="copy mt-6 max-w-xl text-base text-navy sm:text-lg">
            Wake, walk, work, wellness, and wonder. A quiet rhythm for a body
            that feels free, and a life with room to breathe.
          </p>
        </div>

        <ol className="mt-14 sm:mt-16">
          {pillars.map((pillar, index) => (
            <li key={pillar.name}>
              <WaveDivider
                tone={index % 2 === 0 ? "navy" : "gold"}
                path={index + 1}
                length="rule"
              />
              <div className="grid gap-3 py-8 sm:grid-cols-[4.5rem_13rem_minmax(0,1fr)] sm:items-baseline sm:gap-8 sm:py-10">
                <span className="eyebrow flex items-center gap-3 text-navy">
                  <span className="size-1.5 rotate-45 bg-gold" aria-hidden="true" />
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="section-title text-2xl text-navy sm:text-3xl">{pillar.name}</h3>
                <p className="copy max-w-xl text-base text-navy">{pillar.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <WaveDivider tone="gold" path={5} length="rule" />
      </div>
    </section>
  );
}
