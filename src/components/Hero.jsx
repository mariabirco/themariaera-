/*
  Opening statement. Edit the headline and the short paragraph in place.
  The button opens the discovery-call booking page in a new tab.
*/

import { BOOKING_HREF } from "../site.js";

export default function Hero() {
  return (
    <section id="top" className="px-5 sm:px-8">
      <div className="mx-auto max-w-6xl py-16 sm:py-24 lg:py-28">
        <div className="arrive max-w-xl">
          <p className="text-[0.68rem] font-medium tracking-[0.42em] text-navy sm:text-xs">
            THE MARIA ERA
          </p>

          <h1 className="mt-8 text-[2.7rem] font-light leading-[1.04] tracking-[-0.03em] text-balance text-navy sm:mt-10 sm:text-6xl lg:text-[4.35rem]">
            Feel at home in your <em>body</em> again.
          </h1>

          <div className="mt-8 flex items-center gap-4 sm:mt-10" aria-hidden="true">
            <span className="h-px w-10 bg-gold sm:w-14" />
            <span className="size-1.5 rotate-45 bg-gold" />
            <span className="h-px w-10 bg-gold sm:w-14" />
          </div>

          <p className="mt-8 max-w-md text-base font-light leading-relaxed text-balance text-navy sm:mt-10 sm:text-lg">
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
