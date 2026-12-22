import PaintReveal, { StoryNarrative } from "./PaintReveal.jsx";
import Reveal from "./Reveal.jsx";
import Section from "./Section.jsx";

const IVORY = "#FAF7F2";
const paragraphs = [
  "Every woman carries a quiet version of herself waiting to be heard. Not the version she built to survive, to please, or to stay composed in rooms that asked her to shrink, but the one who remembers what it feels like to breathe freely and belong to herself.",
  "At sixteen, Maria left her hometown of Antipolo, Rizal and began building a life on her own. By twenty-one, she stepped into hospitality, learning the art of grace, composure, and holding space for the world long before anyone taught her how to hold space for her own heart. Years of discipline carried her far, yet something deeper kept calling her home.",
  "Beside her is Lorseene, the seven-year-old girl who has walked through every chapter with her. Maria is the woman rising on top, becoming in full light; Lorseene is the little girl underneath, finally safe enough to unpack what she carried, speak without apology, and paint herself free.",
  "The Maria Era was born from that reunion. It is not a performance of perfection, and it is not a promise to fix you. It is a sanctuary for women who stayed too long in places that no longer fit, ready to trade survival for clarity, elegance, and a life that truly feels like their own.",
];

function JourneyFrame({ src, alt, caption, variant, width, height }) {
  return (
    <figure className={`portrait portrait-${variant}`}>
      <div className="portrait-halo" aria-hidden="true" />
      <div className="portrait-arch">
        <img src={src} alt={alt} width={width} height={height} decoding="async" />
      </div>
      <figcaption>
        <span className="portrait-caption">{caption}</span>
      </figcaption>
    </figure>
  );
}

export default function About() {
  return (
    <Section id="story" className="band-bright" edgeFill={IVORY} edgeVariant={2}>
      <div className="story-layout">
        <div className="story-heading">
          <Reveal>
            <p className="eyebrow text-navy">Share Maria's Story</p>
          </Reveal>
          <h2 className="section-title life-becoming mt-5 max-w-md text-[2.05rem] text-navy sm:text-[2.55rem] lg:text-[3.05rem]">
            <span className="life-becoming-glow" aria-hidden="true" />
            <span className="life-becoming-stardust" aria-hidden="true" />
            <span className="life-becoming-sparkles" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </span>
            <PaintReveal as="span" className="life-becoming-text" text="A Life Becoming." pace="heading" delay={180} />
          </h2>
        </div>

        <Reveal className="story-portrait" delay={80}>
          <JourneyFrame
            src="/images/maria-bixby-conservatory.jpg"
            alt="Maria Birco today in a sunlit conservatory, holding her Pomeranian Bixby"
            caption="Maria today, with Bixby"
            variant="present"
            width="1500"
            height="2014"
          />
        </Reveal>

        <div className="story-body">
          <StoryNarrative
            paragraphs={paragraphs}
            closingLine="Picture yourself in your peaceful home."
            insertAfter={1}
            insert={
              <Reveal className="story-lorseene-wrap">
                <figure className="portrait portrait-childhood story-lorseene">
                  <div className="portrait-halo" aria-hidden="true" />
                  <div className="portrait-arch">
                    <img
                      src="/images/maria-childhood-lorseene.jpg"
                      alt="Lorseene, age 7, standing on a Philippine street"
                      width="1500"
                      height="2667"
                      decoding="async"
                    />
                  </div>
                  <figcaption>
                    <span className="portrait-caption">Lorseene, age 7</span>
                  </figcaption>
                </figure>
              </Reveal>
            }
          />
        </div>
      </div>
    </Section>
  );
}
