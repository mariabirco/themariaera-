import BookLink from "./BookLink.jsx";
import Section from "./Section.jsx";
import WaveDivider from "./WaveDivider.jsx";

const SAND = "#F6F0E6";

export default function Hero() {
  return (
    <Section id="top" className="band-hero" pad="hero" edgeFill={SAND} edgeVariant={0}>
      <div className="hero-layout">
        <div className="hero-intro arrive">
          <p className="eyebrow text-navy">The Maria Era</p>
          <h1 className="display mt-6 max-w-[9.2em] text-navy sm:mt-7">
            Feel at home in your <em>body</em> again.
          </h1>
          <p className="lede mt-5 max-w-md sm:mt-6">Plan with peace, not from pressure</p>
        </div>

        <div className="hero-visual arrive arrive-2" aria-hidden="true">
          <div className="medallion">
            <div className="medallion-glow" />
            <div className="medallion-ring">
              <img src="/logo.png" alt="" width="716" height="716" decoding="async" />
            </div>
          </div>
        </div>

        <div className="hero-actions arrive arrive-3">
          <WaveDivider tone="duo" path={0} length="short" />
          <p className="copy mt-6 max-w-md text-base text-pretty text-navy sm:text-lg">
            Gut health and body transformation coaching: a grounded path back to energy, ease, and a body you trust.
          </p>
          <div className="mt-8 flex flex-col items-start gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center">
            <BookLink />
            <a href="#pillars" className="btn btn-ghost">
              <span className="btn-glitter" aria-hidden="true" />
              <span className="btn-label">Explore the 5Ws</span>
            </a>
          </div>
          <p className="quiet-note mt-4">30 minutes, complimentary</p>
        </div>
      </div>
    </Section>
  );
}
