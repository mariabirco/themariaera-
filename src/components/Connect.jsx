/*
  Book a discovery call.

  EMAIL is the address on the page.
  BOOKING_HREF is the button. It opens a draft email for now.
  When you have a scheduler, paste that link here instead, for example:
    const BOOKING_HREF = "https://cal.com/your-name/discovery";
*/

const EMAIL = "hello@themariaera.com";
const BOOKING_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent("Discovery Call")}`;

export default function Connect() {
  return (
    <section
      id="connect"
      className="flex min-h-[calc(100dvh-4rem)] items-center bg-navy text-ivory"
    >
      <div className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8 sm:py-32">
        <p className="text-[0.68rem] font-medium tracking-[0.38em] text-gold sm:text-xs">
          CONNECT
        </p>
        <h2 className="mt-6 text-3xl font-light leading-[1.12] tracking-[-0.02em] text-balance sm:text-4xl lg:text-5xl">
          Begin with a conversation.
        </h2>

        <div className="mx-auto mt-8 flex items-center justify-center gap-4" aria-hidden="true">
          <span className="h-px w-10 bg-gold sm:w-14" />
          <span className="size-1.5 rotate-45 bg-gold" />
          <span className="h-px w-10 bg-gold sm:w-14" />
        </div>

        <p className="mx-auto mt-8 max-w-md text-base font-light leading-relaxed text-balance text-ivory sm:text-lg">
          If your body has been asking for a different pace, a discovery call is
          a gentle place to start. Write a few lines about where you are.
        </p>

        <a
          href={BOOKING_HREF}
          className="mt-10 inline-flex min-h-12 items-center justify-center bg-ivory px-7 text-[0.95rem] font-medium tracking-wide text-navy transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          Book a Discovery Call
        </a>

        <p className="mt-8 text-sm font-light text-ivory">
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
