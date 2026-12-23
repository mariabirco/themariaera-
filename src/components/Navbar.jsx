import { useEffect, useState } from "react";
import WaveDivider from "./WaveDivider.jsx";

const links = [
  { href: "#pillars", label: "5Ws to Freedom" },
  { href: "#story", label: "Maria's Story" },
  { href: "#coaching", label: "Coaching" },
  { href: "#connect", label: "Connect" },
];

function NavLink({ href, className, onClick, children }) {
  return (
    <a href={href} onClick={onClick} className={`nav-link ${className}`}>
      <span className="nav-label">
        {children}
        <span className="nav-sheen" aria-hidden="true">
          {children}
        </span>
      </span>
    </a>
  );
}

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
    <header className="site-header sticky top-0 z-40">
      <a href="#top" className="skip-link">
        Skip to content
      </a>

      <div className="header-surface">
        <div className="px-5 sm:px-8">
          <div className="mx-auto flex h-[4.75rem] max-w-6xl items-center justify-between gap-6">
            <a href="#top" onClick={close} className="inline-flex h-[4.75rem] shrink-0 items-center gap-3 text-navy">
              <span className="logo-mark">
                <span className="logo-bleed" aria-hidden="true" />
                <img
                  src="/logo.png"
                  alt=""
                  width="716"
                  height="716"
                  decoding="async"
                  className="h-11 w-11 shrink-0 object-contain"
                />
              </span>
              <span className="wordmark">The Maria Era</span>
            </a>

            <nav className="hidden items-center gap-x-7 lg:flex" aria-label="Primary">
              {links.map((link) => (
                <NavLink
                  key={link.href}
                  href={link.href}
                  className="inline-flex h-[4.75rem] items-center text-sm"
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <button
              type="button"
              className="menu-button lg:hidden"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="btn-glitter" aria-hidden="true" />
              <span className="btn-label">{open ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>

        {open ? (
          <nav id="site-menu" aria-label="Primary" className="px-5 pb-5 lg:hidden sm:px-8">
            <div className="mx-auto max-w-6xl">
              <WaveDivider tone="gold" path={3} length="rule" />
              {links.map((link) => (
                <NavLink
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  className="block py-3.5 text-base"
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </nav>
        ) : null}
      </div>

      <svg
        className="header-wave"
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          fill="#ffffff"
          d="M-36 0 H1476 V26 C1390 26 1316 38 1198 30 C1064 21 978 20 854 29 C714 39 620 40 484 29 C348 18 262 22 154 31 C62 38 6 26 -36 26 Z"
        />
        <path
          fill="none"
          stroke="#C9A86A"
          strokeWidth="1.4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          opacity="0.8"
          d="M-36 26 C6 26 62 38 154 31 C262 22 348 18 484 29 C620 40 714 39 854 29 C978 20 1064 21 1198 30 C1316 38 1390 26 1476 26"
        />
      </svg>
    </header>
  );
}
