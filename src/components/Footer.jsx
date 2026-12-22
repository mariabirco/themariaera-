import { EMAIL } from "../site.js";
import MailLink from "./MailLink.jsx";
import WaveDivider from "./WaveDivider.jsx";

export default function Footer() {
  return (
    <footer className="bg-ivory-bright px-5 pb-14 pt-6 text-center sm:px-8 sm:pb-16 sm:pt-8">
      <img
        src="/logo.png"
        alt=""
        width="716"
        height="716"
        decoding="async"
        className="mx-auto h-16 w-16 object-contain"
      />
      <p className="wordmark mt-4 text-navy">The Maria Era</p>
      <div className="mt-3 flex justify-center">
        <WaveDivider tone="duo" path={2} length="short" />
      </div>
      <p className="copy mt-4 text-sm text-navy">
        <MailLink className="mail-link inline-block py-2">{EMAIL}</MailLink>
      </p>
      <p className="copy mt-3 text-[0.72rem] tracking-[0.14em] text-navy sm:text-xs">
        © 2026 The Maria Era
      </p>
      <p className="copy mt-2 text-[0.72rem] tracking-[0.14em] text-navy sm:text-xs">
        <a
          href="https://themariaera.com"
          className="mail-link inline-block py-2"
        >
          themariaera.com
        </a>
      </p>
      <p className="copy mt-3 max-w-md mx-auto text-[0.68rem] leading-relaxed tracking-[0.04em] text-navy/70">
        Ambient music: "Night on the Docks - Sax" by Kevin MacLeod (incompetech.com), CC BY 4.0.
      </p>
    </footer>
  );
}
