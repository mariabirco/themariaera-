import { EMAIL } from "../site.js";
import BookLink from "./BookLink.jsx";
import MailLink from "./MailLink.jsx";
import Section from "./Section.jsx";
import WaveDivider from "./WaveDivider.jsx";

const BRIGHT = "#FFFDF9";

export default function Connect() {
  return (
    <Section
      id="connect"
      className="band-navy text-ivory-bright"
      pad="close"
      edgeFill={BRIGHT}
      edgeVariant={4}
      edgeTone="dark"
    >
      <div className="mx-auto max-w-xl text-center">
        <p className="eyebrow justify-center text-ivory-bright">Connect</p>
        <h2 className="section-title mt-6 text-4xl text-ivory-bright sm:text-5xl lg:text-[3.4rem]">
          Begin with a conversation.
        </h2>
        <div className="mt-6 flex justify-center">
          <WaveDivider tone="gold" path={1} length="short" />
        </div>
        <p className="copy mx-auto mt-6 max-w-md text-base text-pretty text-ivory-bright sm:text-lg">
          If your body has been asking for a different pace, a discovery call is a gentle place to start.
        </p>
        <div className="mt-9">
          <BookLink className="btn btn-light" />
        </div>
        <p className="quiet-note mt-4 text-ivory-bright">30 minutes, complimentary</p>
        <p className="copy mt-8 text-sm text-ivory-bright sm:text-base">Or write directly to</p>
        <div className="mt-4">
          <MailLink className="btn btn-light">
            <span className="btn-glitter" aria-hidden="true" />
            <span className="btn-label">{EMAIL}</span>
          </MailLink>
        </div>
        <p className="quiet-note mt-4 text-ivory-bright">
          My phone number is shared privately once you begin coaching with me.
        </p>
      </div>
    </Section>
  );
}
