import Reveal from "./Reveal.jsx";
import Section from "./Section.jsx";

const IVORY = "#FAF7F2";

const paragraphs = [
  "Some names are given to us softly, and then they wait, patient as morning light, for us to grow into them.",
  "Mine has been with me all along, held close through every season of my life. I could whisper it, yet for so long I could not quite hold it in my hands. Through the years of working and giving, of tending to everyone and keeping everything gently together, she lingered just behind me, present and yet unseen, waiting for the quiet moment I would turn around and meet her eyes.",
  "That moment has arrived. Slowly, tenderly, I am showing her now, painting myself free in soft and honest brushstrokes, letting color return to every place I once left pale. She is the one becoming, the woman I am learning to trust, to cherish, and to love out loud.",
  "She has always been my first name, written quietly before all the others.",
  "Her name is Maria, and she is the full name.",
  "Maria is my full name, written Ma. Lorseene. For years she lived inside those two short letters, easy to say yet hard to write down, there all along but never quite seen. Behind that name is the woman I was always meant to be, finally stepping into the light.",
  "Beneath her is Lorseene, my given name, made by combining my mother Lorna's name and my father Senen's. Lorseene is the little girl who walks beside me and shares every step.",
  "I was born and raised in the Philippines. I moved out of my hometown in Rizal at 16 and I have been independent since then. At twenty-one I began in hospitality, then four years in real estate. Now I am shifting from sales into coaching in gut health and body transformation.",
  "I am building my life around the 5Ws to Freedom: Wake Up, Walk, Work, Wonder, and Wellness. This is the path of my book, How to Claim Your Free Dream Life: Using the 5Ws to Freedom.",
  "Something happened to me in childhood that I carried for a long time without words. It made me deeply conscious of my body: how I looked, how I was seen, and whether I felt safe in my own skin. There was a lot going on inside me, more than anyone around me could see. Caring for my body now is how I come home to it, gently and honestly.",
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
