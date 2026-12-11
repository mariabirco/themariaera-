/*
  My Story. Rewrite the paragraphs in your own voice.
*/

const paragraphs = [
  "Maria Birco coaches people who are ready to understand their gut and feel at home in their bodies again. The work is personal, unhurried, and built around daily life.",
  "She came to this work through her own body: what shifted, what she stopped forcing, and what she now trusts about food, rest, and pace.",
  "She walks with people who are tired of starting over. The work is gut health, body transformation, and a rhythm that can stay.",
];

export default function About() {
  return (
    <section id="story" className="border-t border-gold/40 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl py-20 sm:py-28">
        <div className="max-w-xl">
          <p className="text-[0.68rem] font-medium tracking-[0.38em] text-navy sm:text-xs">
            MY STORY
          </p>
          <h2 className="mt-5 text-3xl font-light leading-[1.12] tracking-[-0.02em] text-balance text-navy sm:text-4xl lg:text-5xl">
            Care that started in her own body.
          </h2>
          <div className="mt-8 space-y-5 text-base font-light leading-relaxed text-navy sm:text-lg">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
