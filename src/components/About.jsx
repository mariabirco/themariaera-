import Reveal from "./Reveal.jsx";
import Section from "./Section.jsx";

const IVORY = "#FAF7F2";

const paragraphs = [
  "Every woman carries a version of herself that has been waiting to be painted into the light. Like a clean canvas waiting for the first brushstroke, my own name waited patiently for me to grow into her. She has been with me all along, held close through every season of my life. I could whisper her, yet for so long I could not quite hold her or feel her in my heart. Through the years of working and giving, of tending to everyone and keeping everything gently together, she lingered just behind me, present and yet unseen, waiting for the quiet moment I would turn around and meet her eyes.",
  "That moment has arrived. With soft, honest brushstrokes, I am bringing the whole picture together and painting myself free. Maria is my first name, written Ma. Lorseene. For so long, she lived inside those two short letters with a dot, and that dot felt like the end, a period stopping her right there before her story could even unfold. I am showing Ma. to the world now because she is not just an abbreviation that stops at a dot. So many women who share this name quietly wonder why they never get to speak it in full or live to their fullest potential. Stepping forward as Maria is my way of turning that period into the first brushstroke. Something in me was always meant to be seen, cared for, graceful, and feminine, and now I am finally letting her take up the whole canvas.",
  "Beneath her is Lorseene, woven from Mama Lorna's name and Papa Senen's. Lorseene is the little girl who carried so much before she had the words for it, the one who learned early how to be strong, how to stay quiet, and how to hold everything together. She was never left behind. Today, she walks beside Maria and shares every step, no longer hidden in the background, finally held with the tenderness and safety she always deserved.",
  "I was born and raised in the Philippines. I moved out of my hometown in Rizal at 16, and I have been independent since then. At 21, I began in hospitality, then spent 4 years in real estate. Now I am shifting from sales into coaching in gut health and body transformation, sharing the path I am walking myself with women who are ready for a gentle reminder and a guide way back to themselves.",
  "I am building my life around the Five W's to Freedom: Wake Up, Walk, Work, Wonder, and Wellness. This is the heart of my book, How to Claim Your Free Dream Life Using the Five W's to Freedom, and the foundation of returning to center.",
  "Something happened to me in childhood that I carried for a long time without words. It made me deeply conscious of my body: how I looked, how I was seen, and whether I felt safe in my own skin. There was a lot going on inside me, more than anyone around me could see. Caring for my body now is how I come home to it.",
  "Every morning I wake up with intention, I begin the day with a soft first brushstroke of gratitude and clarity. That calm carries me into every walk, where each gentle step brings flow to the canvas. From that steadiness, my work focuses on achieving a goal, shaping a life toward freedom. In the moments of wonder, I open my eyes to the beauty already around me, adding light and color to the smallest detail. And through every honest choice I make for my wellness, nourishing my gut and honoring my body with care, the whole portrait settles into lasting peace. By nightfall, with all five W's gently fulfilled, I drift into a restful sleep, feeling full, grateful for a day well lived. Together, these daily choices become my consistent action, each one brushing my life with intention and care. I no longer allow old shadows to define the picture; I meet myself with softness. With guidance, honesty, and an open heart, I am painting the woman I am becoming and the life that is truly meant for me to live, one color at a time. I love sharing this energy openly with you because you belong here too, with room to breathe, picking the right brush and gently becoming the version of yourself you were always meant to come home to.",
];

export default function About() {
  return (
    <Section id="story" className="band-bright" edgeFill={IVORY} edgeVariant={2}>
      <div className="story-layout">
        <Reveal className="story-heading">
          <p className="eyebrow text-navy">Share Maria's Story</p>
          <h2 className="section-title mt-5 max-w-md text-4xl text-navy sm:text-5xl lg:text-[3.4rem]">
            A Life Becoming.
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
