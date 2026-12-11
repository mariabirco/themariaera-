/*
  Closing line. The year and the site name live here.
*/

export default function Footer() {
  return (
    <footer className="border-t border-gold/40 px-5 py-12 text-center sm:px-8 sm:py-14">
      <img
        src="/logo.png"
        alt=""
        width="716"
        height="716"
        decoding="async"
        className="mx-auto h-14 w-14 object-contain"
      />
      <p className="mt-4 text-[0.68rem] font-medium tracking-[0.34em] text-navy sm:text-xs">
        THE MARIA ERA
      </p>
      <p className="mt-4 text-[0.7rem] tracking-[0.16em] text-navy sm:text-xs">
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
