/*
  My Story. Rewrite the paragraphs in your own voice.
*/

import WaveDivider from "./WaveDivider.jsx";

const paragraphs = [
  "Maria Birco coaches people who are ready to understand their gut and feel at home in their bodies again. The work is personal, unhurried, and built around daily life.",
  "She came to this work through her own body: what shifted, what she stopped forcing, and what she now trusts about food, rest, and pace.",
  "She walks with people who are tired of starting over. The work is gut health, body transformation, and a rhythm that can stay.",
];

export default function About() {
  return (
    <section id="story">
      <WaveDivider tone="navy" path={2} />
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="max-w-xl">
          <p className="eyebrow text-navy">My Story</p>
          <h2 className="section-title mt-5 text-3xl text-navy sm:text-4xl lg:text-5xl">
            Care that started in her own body.
          </h2>
          <div className="copy mt-8 space-y-5 text-base text-navy sm:text-lg">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
