/*
  The Maria Era — starter page

  The whole landing page lives in this file, so it is easy to open in Cursor
  and shape visually. Grow it by adding a <section> at each note below:

    Hero           — the opening statement (what you see now)
    Story          — Maria's point of view
    Coaching       — programs and how it works
    Testimonials   — client words
    Contact        — how to reach her

  Photos go in public/images/. Use them like this:
    <img src="/images/portrait.jpg" alt="Maria Birco" />

  Colors and fonts live in src/index.css.
*/

export default function App() {
  return (
    <div className="page-wash flex min-h-dvh flex-col bg-ivory font-sans text-navy">
      <div className="flex flex-1 flex-col p-3 sm:p-5 md:p-6">
        <div className="flex flex-1 flex-col border border-gold/60 px-6 py-12 sm:px-12 sm:py-16">
          {/* Hero */}
          <main className="arrive mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center text-center">
            <p className="text-[0.68rem] font-medium tracking-[0.42em] text-navy sm:text-xs">
              THE MARIA ERA
            </p>

            <h1 className="mt-8 max-w-[12em] font-serif text-[2.75rem] font-medium leading-[1.02] tracking-[-0.02em] text-balance text-navy sm:mt-10 sm:text-6xl md:text-[4.75rem]">
              Something <em className="italic">beautiful</em> is becoming.
            </h1>

            <div className="mt-9 flex items-center gap-4 sm:mt-11" aria-hidden="true">
              <span className="h-px w-10 bg-gold sm:w-14" />
              <span className="size-1.5 rotate-45 bg-gold" />
              <span className="h-px w-10 bg-gold sm:w-14" />
            </div>

            <p className="mt-9 max-w-sm text-base font-light leading-relaxed text-balance text-navy sm:mt-11 sm:max-w-md sm:text-lg">
              Gut health & body transformation coaching. Our new home is on its way.
            </p>
          </main>

          {/* Story — add a <section> here when you are ready to tell it. */}
          {/* Coaching — programs, who it is for, and how it works. */}
          {/* Testimonials — a few client words, once you have them. */}
          {/* Contact — a note, a form, or a link to say hello. */}

          <footer className="pt-16 text-center text-[0.7rem] tracking-[0.16em] text-navy sm:text-xs">
            © 2026 The Maria Era ·{" "}
            <a
              href="https://themariaera.com"
              className="underline decoration-gold/70 underline-offset-4 transition-colors hover:decoration-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              themariaera.com
            </a>
          </footer>
        </div>
      </div>
    </div>
  );
}
