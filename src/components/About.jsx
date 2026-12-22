import PaintReveal, { StoryNarrative } from "./PaintReveal.jsx";
import Reveal from "./Reveal.jsx";
import Section from "./Section.jsx";

const IVORY = "#FAF7F2";
const OPENING_LINE = "Every woman carries a version of herself";

const paragraphs = [
  "Every woman carries a version of herself that has been waiting to be painted into a frame. Like a clean canvas waiting for the first brushstroke, my own name waited patiently for me to grow into her. She has been with me all along, held close through every season of my life. I could whisper her, yet for so long I could not see her. Through the years of working and giving, of being available to everyone and keeping everything together, she stays beside me, present and yet unseen. Waiting for that moment, I would be fully embracing her.",
  "That moment has arrived with softness, honesty, and openness. I am bringing the whole picture together and painting myself free. Maria is my first name written Ma. Lorseene. For so long, she lived inside those two short letters with a dot, and that dot felt like the end, a period stopping her right there before her story could even be shared. I am showing Ma. in full now because she is not just an abbreviation that stops at a dot. So many women who share this name quietly wonder why they never get to write it in full or live to their fullest potential. Stepping forward as Maria is my way of turning that period into the first splash of color. Something in me was sitting in the dark corner of the frame, and now I am coloring every corner of my life.",
  "Beside her is Lorseene, woven from Mama Lorna's name and Papa Senen's first name. Lorseene is the little girl who seemed to know so much before she ever had the words for it. She always felt different, as if the colors around her were always a shade too bright for her own skin. Early on, she learned to guard herself from other people, and to find her way through the days when her own emotions felt bigger than she could control. Deep inside her, there was emptiness she could not fully understand. Today she moves beside Maria, hand in hand, painting the same canvas. Found the love and safety she always had.",
  "I was born and raised in the Philippines. I moved out of my hometown in Rizal at sixteen and I have been independent since then. At twenty-one, I began my career in hospitality, opened the world of Airbnb, and endured four years in real estate in Manila. Now I am stepping from sales into health and wellness coaching, sharing the path I am walking myself with women who are ready for a gentle reminder and a proper guide way back to center. I am creating my life around the Five W's to Freedom: Wake Up, Walk, Work, Wonder, and Wellness. This is the soul of my book, How to Claim Your Freedom Life: The 5Ws of Becoming (for the one who stayed too long), and the vision of returning to center, and its companion workbook where the real work begins.",
  "Something happened to me in childhood that I carried for a long time without the guidance to name it. It made me deeply conscious of my body, how I look, how I was seen, and whether I felt safe in my own skin. There was a whole world moving inside me, more than anyone around me could see. I could not explain the questions circling in my head. Where am I going. Who should I trust. What is my purpose in life. Growing up, I did not yet have the words for any of it. Caring for my body now is how I come home to me.",
  "Each day I wake up with intention, and the day unfolds like a blank canvas waiting for my hand. I begin with a soft brush stroke of gratitude and clarity, and that presence carries me into every walk, where each gentle step flows into the day. From that awareness, my work focuses on achieving a goal, shaping a life toward freedom. In the moments of wonder, I open my eyes to the beauty already around me, adding light and color to the smallest detail. Through every honest choice for my wellness, nourishing my gut and honoring my body with care, the whole portrait settles into lasting peace. By nightfall, with all five W's gently fulfilled, I drift into a restful sleep, feeling full, grateful for a day well lived. Each day I choose to show up for myself with a new reality. It is a promise I keep with color I choose myself, from the first light of opening my eyes to the restful close of a peaceful evening. I meet myself with softness, guidance, honesty, and an open heart. I am painting the woman I am becoming and the life I truly enjoy, one color at a time. I love sharing this energy openly with you because you belong here too. With space to breathe, picking the right brush, and paint a life gently becoming the version of yourself you were always meant to create.",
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
            openingLine={OPENING_LINE}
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
