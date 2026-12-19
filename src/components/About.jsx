import Reveal from "./Reveal.jsx";
import Section from "./Section.jsx";

const IVORY = "#FAF7F2";

const paragraphs = [
  "Some names are given to us softly, and then they wait, patient as an untouched canvas, for us to grow into them. Mine has been with me all along, held close through every season of my life. I could whisper it, yet for so long I could not quite hold it. I could not quite feel it in my heart. Through the years of working and giving, of tending to everyone and keeping everything gently together, she lingered just behind me, present and yet unseen, waiting for the quiet moment I would turn around and meet her eyes.",
  "That moment has arrived. With soft, honest brushstrokes, I am bringing the whole picture together and painting myself free. Maria is my full name, written Ma. Lorseene. For so long, she lived inside those two short letters, easy to say yet hard to write down, always there but never quite seen. Behind that name is the woman I was always meant to be, finally stepping into the light.",
  "Beneath her is Lorseene, my given name, woven from my mother Lorna's name and my father Senen's. Lorseene is the little girl who walks beside me and shares every step.",
  "I was born and raised in the Philippines. I moved out of my hometown in Rizal at 16, and I have been independent since then. At 21, I began in hospitality, then spent 4 years in real estate. Now I am shifting from sales into coaching in gut health and body transformation, sharing the path I am walking myself with women who are ready for gentle guidance and a way back to themselves.",
  "I am building my life around the Five W's to Freedom: Wake Up, Walk, Work, Wonder, and Wellness. This is the heart of my book, How to Claim Your Free Dream Life Using the Five W's to Freedom, and the foundation of returning to center.",
  "Something happened to me in childhood that I carried for a long time without words. It made me deeply conscious of my body: how I looked, how I was seen, and whether I felt safe in my own skin. There was a lot going on inside me, more than anyone around me could see. Caring for my body now is how I come home to it, gently and honestly, one brushstroke at a time.",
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
          <p className="lede mt-8 max-w-md">Return to center, feel at home in your body, and build a life of real freedom.</p>
        </Reveal>
      </div>
    </Section>
  );
}
