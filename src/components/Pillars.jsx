/*
  5W to Freedom. Edit a name or a description in the list below.
  The layout updates on its own.
*/

const pillars = [
  {
    name: "Wake Up",
    text: "Begin before the day begins. Water, a few still minutes, and a morning that is yours — so the body starts from calm instead of catching up.",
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
    text: "Nourish from the inside. Meals, sleep, and gut care that feel kind — a way of eating you can live inside, season after season.",
  },
  {
    name: "Wonder",
    text: "Keep a place for joy. Curiosity, beauty, and unhurried time are part of getting well. They are how a body remembers it is alive.",
  },
];

export default function Pillars() {
  return (
    <section id="pillars" className="border-t border-gold/40 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl py-20 sm:py-28">
        <div className="max-w-2xl">
          <p className="text-[0.68rem] font-medium tracking-[0.38em] text-navy sm:text-xs">
            5W TO FREEDOM
          </p>
          <h2 className="mt-5 text-3xl font-light leading-[1.12] tracking-[-0.02em] text-balance text-navy sm:text-4xl lg:text-5xl">
            Five ways back to yourself.
          </h2>
          <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-navy sm:text-lg">
            Wake, walk, work, wellness, and wonder. A quiet rhythm for a body
            that feels free, and a life with room to breathe.
          </p>
        </div>

        <ol className="mt-14 border-b border-gold/40 sm:mt-16">
          {pillars.map((pillar, index) => (
            <li
              key={pillar.name}
              className="grid gap-3 border-t border-gold/40 py-8 sm:grid-cols-[4.5rem_13rem_minmax(0,1fr)] sm:items-baseline sm:gap-8 sm:py-10"
            >
              <span className="flex items-center gap-3 text-[0.68rem] font-medium tracking-[0.28em] text-navy">
                <span className="size-1.5 rotate-45 bg-gold" aria-hidden="true" />
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-2xl font-light tracking-[-0.02em] text-navy sm:text-3xl">
                {pillar.name}
              </h3>
              <p className="max-w-xl text-base font-light leading-relaxed text-navy">
                {pillar.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
