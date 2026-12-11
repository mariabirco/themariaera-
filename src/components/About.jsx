/*
  My Story. Rewrite the paragraphs in your own voice.
  The framed block is ready for a photo:

    <img
      src="/images/maria-story.jpg"
      alt="Maria Birco"
      className="aspect-[3/4] h-full w-full object-cover"
    />
*/

const paragraphs = [
  "Maria Birco coaches people who are ready to understand their gut and feel at home in their bodies again. The work is personal, unhurried, and built around daily life.",
  "She came to this work through her own body. This is the place for that story — what shifted, what she stopped forcing, and what she now trusts about food, rest, and pace.",
  "She walks with people who are tired of starting over. The work is gut health, body transformation, and a rhythm that can stay.",
];

export default function About() {
  return (
    <section id="story" className="border-t border-gold/40 px-5 sm:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 py-20 sm:gap-16 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <div className="order-1 max-w-xl lg:order-2">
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

        <figure className="order-2 mx-auto w-full max-w-md lg:order-1 lg:mx-0">
          <div className="border border-gold/60 p-3 sm:p-4">
            <div className="flex aspect-[3/4] flex-col items-center justify-center bg-navy/[0.04] px-6 text-center">
              <span className="size-1.5 rotate-45 bg-gold" aria-hidden="true" />
              <p className="mt-5 text-[0.68rem] font-medium tracking-[0.32em] text-navy">
                PORTRAIT
              </p>
              <p className="mt-3 text-sm font-light leading-relaxed text-navy">
                public/images/maria-story.jpg
              </p>
            </div>
          </div>
          <figcaption className="mt-4 text-[0.68rem] font-medium tracking-[0.28em] text-navy">
            MARIA BIRCO
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
