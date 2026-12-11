import { useEffect, useState } from "react";
import WaveDivider from "./WaveDivider.jsx";

/*
  Sticky header. Edit the link list to rename a section or point
  somewhere new. The href should match that section's id.
*/

const links = [
  { href: "#pillars", label: "5W to Freedom" },
  { href: "#story", label: "My Story" },
  { href: "#coaching", label: "Coaching" },
  { href: "#connect", label: "Connect" },
];

const linkClass =
  "text-navy underline decoration-transparent underline-offset-[6px] transition-colors hover:decoration-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;

    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-ivory">
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:text-ivory focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-gold"
      >
        Skip to content
      </a>

      <div className="px-5 sm:px-8">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6">
          <a
            href="#top"
            onClick={close}
            className="eyebrow inline-flex h-16 shrink-0 items-center gap-3 text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <img
              src="/logo-nav.png"
              alt=""
              width="716"
              height="716"
              decoding="async"
              className="h-10 w-10 shrink-0 object-contain"
            />
            THE MARIA ERA
          </a>

          <nav className="hidden items-center gap-x-6 lg:flex" aria-label="Primary">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`${linkClass} inline-flex h-16 items-center text-sm font-normal`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="eyebrow inline-flex min-h-11 items-center px-2 text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold lg:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <WaveDivider tone="gold" path={3} length="rule" />

      {open ? (
        <nav id="site-menu" aria-label="Primary" className="px-5 pb-3 lg:hidden sm:px-8">
          <div className="mx-auto max-w-6xl">
            {links.map((link, index) => (
              <div key={link.href}>
                {index > 0 ? (
                  <WaveDivider tone={index % 2 === 0 ? "navy" : "gold"} path={index} length="rule" />
                ) : null}
                <a
                  href={link.href}
                  onClick={close}
                  className={`${linkClass} block py-3.5 text-base font-normal`}
                >
                  {link.label}
                </a>
              </div>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
