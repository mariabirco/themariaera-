import Reveal from "./Reveal.jsx";
import Section from "./Section.jsx";

const IVORY = "#FAF7F2";

const paragraphs = [
  "My given name is Lorseene, the spelling on my passport. It is made from my mother, Lorna, and my father, Senen, in the Filipino tradition of combining parents' names. Both of them live in that one name.",
  "Maria is the name that has always been with me. Maria is the one becoming, and Lorseene is the little girl who walks beside me and shares every step.",
  "I was born and raised in the Philippines. I moved out of my hometown of Antipolo, Rizal at sixteen and have lived on my own ever since. At twenty-one I began in hospitality, then the care of homes through Airbnb, then four years in real estate. Now I am shifting into coaching in gut health and body transformation.",
  "I am building my life around the 5Ws to Freedom: Wake Up, Walk, Work, Wonder, and Wellness. This is the path of my book, How to Claim Your Free Dream Life: Using the 5Ws to Freedom.",
  "In this season of becoming, I am committing to my health. I am letting go of vaping, practicing intentional fasting, and investing in restoring my smile in 2027.",
];

export default function About() {
  return (
    <Section id="story" className="band-bright" edgeFill={IVORY} edgeVariant={2}>
      <div className="story-layout">
        <Reveal className="story-heading">
          <p className="eyebrow text-navy">Share Maria's Story</p>
          <h2 className="section-title mt-5 max-w-md text-4xl text-navy sm:text-5xl lg:text-[3.4rem]">
            A life still becoming.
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
