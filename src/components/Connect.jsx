/*
  Book a discovery call.

  EMAIL is the address on the page.
  BOOKING_HREF opens Maria's Google Calendar appointment page.
*/

import { BOOKING_HREF, EMAIL } from "../site.js";
import WaveDivider from "./WaveDivider.jsx";

export default function Connect() {
  return (
    <section
      id="connect"
      className="flex min-h-[calc(100dvh-5.5rem)] items-center bg-navy text-ivory"
    >
      <div className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8 sm:py-32">
        <p className="eyebrow text-ivory">Connect</p>
        <h2 className="section-title mt-6 text-3xl text-ivory sm:text-4xl lg:text-5xl">
          Begin with a conversation.
        </h2>

        <div className="mt-8">
          <WaveDivider tone="gold" path={1} length="short" className="mx-auto" />
        </div>

        <p className="copy mx-auto mt-8 max-w-md text-base text-balance text-ivory sm:text-lg">
          If your body has been asking for a different pace, a discovery call is
          a gentle place to start.
        </p>

        <a
          href={BOOKING_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex min-h-12 items-center justify-center bg-ivory px-7 text-[0.95rem] font-medium tracking-wide text-navy transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          Book a Discovery Call
        </a>

        <p className="copy mt-8 text-sm text-ivory">
          Or write directly to{" "}
          <a
            href={`mailto:${EMAIL}`}
            className="inline-block py-2 underline decoration-gold/80 underline-offset-4 transition-colors hover:decoration-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            {EMAIL}
          </a>
        </p>
      </div>
    </section>
  );
}
