/*
  Closing line. The year and the site name live here.
*/

import WaveDivider from "./WaveDivider.jsx";

export default function Footer() {
  return (
    <footer className="px-5 pb-12 text-center sm:px-8 sm:pb-14">
      <WaveDivider tone="navy" path={5} />
      <img
        src="/logo.png"
        alt=""
        width="716"
        height="716"
        decoding="async"
        className="mx-auto mt-12 h-14 w-14 object-contain sm:mt-14"
      />
      <p className="eyebrow mt-4 text-navy">The Maria Era</p>
      <p className="copy mt-4 text-[0.7rem] tracking-[0.16em] text-navy sm:text-xs">
        © 2026 The Maria Era ·{" "}
        <a
          href="https://themariaera.com"
          className="inline-block py-2 underline decoration-gold/70 underline-offset-4 transition-colors hover:decoration-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          themariaera.com
        </a>
      </p>
    </footer>
  );
}
