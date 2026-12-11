/*
  Client stories. Replace each quote and name with a real one.
  These three are placeholders, so the page is honest until you swap them.
*/

const stories = [
  {
    quote:
      "I stopped treating my body like a project. Meals are simple again, and the afternoon crash is gone.",
    name: "Placeholder · client story",
  },
  {
    quote:
      "There was no extreme to survive. Just a way of eating and moving I could keep on an ordinary Tuesday.",
    name: "Placeholder · client story",
  },
  {
    quote:
      "The five pillars gave my days a shape. I wake up, I walk, and my gut is finally quiet.",
    name: "Placeholder · client story",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="border-t border-gold/40 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl py-20 sm:py-28">
        <div className="max-w-2xl">
          <p className="text-[0.68rem] font-medium tracking-[0.38em] text-navy sm:text-xs">
            TESTIMONIALS
          </p>
          <h2 className="mt-5 text-3xl font-light leading-[1.12] tracking-[-0.02em] text-balance text-navy sm:text-4xl lg:text-5xl">
            In their words.
          </h2>
          <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-navy sm:text-lg">
            These lines are waiting for your clients. Swap in their stories when
            you have them.
          </p>
        </div>

        <ul className="mt-14 grid gap-5 sm:mt-16 lg:grid-cols-3 lg:gap-6">
          {stories.map((story) => (
            <li key={story.quote} className="flex border border-gold/50 px-6 py-8 sm:px-8 sm:py-10">
              <blockquote className="flex flex-1 flex-col">
                <span className="block size-1.5 rotate-45 bg-gold" aria-hidden="true" />
                <p className="mt-6 flex-1 text-lg font-light leading-relaxed text-navy">
                  “{story.quote}”
                </p>
                <footer className="mt-8 text-[0.68rem] font-medium tracking-[0.18em] text-navy">
                  {story.name}
                </footer>
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
