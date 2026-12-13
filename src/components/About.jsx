import Reveal from "./Reveal.jsx";
import Section from "./Section.jsx";

const IVORY = "#FAF7F2";

const paragraphs = [
  "I was born and raised in the Philippines. I have lived on my own since I was sixteen.",
  "At twenty-one I began my career in hospitality. I spent four years in real estate, and three years teaching pole dancing.",
  "Then I made a conscious choice. I shifted from high-pressure sales into gut health and body transformation coaching, so people can feel at home in their bodies and build a life of real freedom.",
];

export default function About() {
  return (
    <Section id="story" className="band-bright" edgeFill={IVORY} edgeVariant={2}>
      <div className="story-layout">
        <Reveal className="story-heading">
          <p className="eyebrow text-navy">Share Our Story</p>
          <h2 className="section-title mt-5 max-w-md text-4xl text-navy sm:text-5xl lg:text-[3.4rem]">
            The choice that changed my work.
          </h2>
        </Reveal>

        <Reveal className="story-portrait" delay={80}>
          <figure className="portrait">
            <div className="portrait-halo" aria-hidden="true" />
            <div className="portrait-arch">
              <img
                src="/images/maria-portrait.png"
                alt="Maria Birco, gut health and body transformation coach"
                width="1000"
                height="1000"
                decoding="async"
              />
            </div>
            <figcaption>
              <span className="font-serif text-3xl italic text-navy">Maria Birco</span>
              <span className="copy text-sm tracking-wide text-navy">Gut health and body transformation</span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal className="story-body" delay={140}>
          <div className="copy max-w-xl space-y-5 text-base text-navy sm:text-lg">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="lede mt-8 max-w-md">Feel at home in your body, and build a life of real freedom.</p>
        </Reveal>
      </div>
    </Section>
  );
}
