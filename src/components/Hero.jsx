/*
  Opening statement. Edit the headline and the short paragraph in place.
  The button opens the discovery-call booking page in a new tab.
*/

import { BOOKING_HREF } from "../site.js";
import WaveDivider from "./WaveDivider.jsx";

export default function Hero() {
  return (
    <section id="top" className="px-5 sm:px-8">
      <div className="mx-auto max-w-6xl py-16 sm:py-24 lg:py-28">
        <div className="arrive max-w-xl">
          <p className="eyebrow text-navy">THE MARIA ERA</p>

          <h1 className="display mt-8 text-[2.7rem] text-navy sm:mt-10 sm:text-6xl lg:text-[4.35rem]">
            Feel at home in your <em className="font-light italic">body</em> again.
          </h1>

          <p className="mt-5 max-w-md text-lg font-light italic leading-snug text-navy sm:mt-6 sm:text-xl">
            Plan with peace, not from pressure
          </p>

          <div className="mt-7 sm:mt-8">
            <WaveDivider tone="duo" path={0} length="short" />
          </div>

          <p className="copy mt-7 max-w-md text-base text-balance text-navy sm:mt-8 sm:text-lg">
            Gut health and body transformation coaching: a grounded path back
            to energy, ease, and a body you trust.
          </p>

          <a
            href={BOOKING_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex min-h-12 items-center justify-center bg-navy px-7 text-[0.95rem] font-medium tracking-wide text-ivory transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:mt-12"
          >
            Book a Discovery Call
          </a>
        </div>
      </div>
    </section>
  );
}
