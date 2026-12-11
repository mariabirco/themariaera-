/*
  Hand-drawn section rules. Each path is an uneven cubic curve,
  closer to the logo's asymmetrical M than to a repeating sine.
  Wide and narrow paths are separate so the line stays gentle
  when the viewport changes.
*/

const NAVY = "#14213D";
const GOLD = "#C9A86A";

const wide = [
  "M0 20 C 58 20 86 8 162 15 C 246 23 286 33 378 23 C 478 12 534 7 632 16 C 742 26 798 34 916 21 C 1028 9 1094 6 1204 17 C 1304 27 1362 19 1440 16",
  "M0 14 C 72 14 108 29 198 21 C 296 12 348 6 456 16 C 572 27 638 34 768 19 C 892 5 968 11 1092 22 C 1216 33 1304 17 1440 15",
  "M0 23 C 44 23 96 11 168 18 C 252 26 304 34 418 22 C 528 10 592 6 706 18 C 828 31 904 27 1024 15 C 1144 3 1232 14 1336 20 C 1388 24 1416 18 1440 17",
  "M0 18 C 84 18 136 12 236 16 C 364 21 428 27 552 18 C 692 8 772 8 912 17 C 1052 26 1156 28 1292 17 C 1368 11 1408 16 1440 17",
  "M0 16 C 46 16 74 29 148 21 C 232 12 274 7 366 16 C 468 26 534 33 652 19 C 770 5 856 12 980 20 C 1112 29 1194 23 1304 14 C 1372 8 1410 14 1440 18",
  "M0 24 C 62 24 116 10 208 16 C 316 23 368 33 492 20 C 616 7 698 5 822 17 C 954 30 1042 31 1172 17 C 1288 5 1364 16 1440 20",
];

const narrow = [
  "M0 22 C 30 22 48 9 88 16 C 130 23 154 33 198 22 C 242 11 266 7 312 16 C 346 23 368 28 390 18",
  "M0 14 C 38 14 54 29 102 21 C 152 13 174 7 220 16 C 268 26 298 33 346 19 C 366 13 378 16 390 18",
  "M0 21 C 24 21 42 8 82 15 C 124 22 148 33 196 21 C 242 10 270 6 322 17 C 352 24 372 21 390 16",
  "M0 18 C 42 18 68 12 116 16 C 172 21 198 28 254 18 C 308 8 338 12 390 17",
  "M0 16 C 26 16 42 29 86 21 C 132 12 156 7 204 16 C 256 26 286 33 338 18 C 362 11 376 15 390 18",
  "M0 24 C 32 24 56 10 100 16 C 150 23 176 33 226 19 C 276 6 310 10 354 18 C 372 22 382 19 390 17",
];

const short = [
  "M4 20 C 24 20 36 8 62 14 C 88 20 100 30 128 19 C 154 9 172 6 198 15 C 210 19 216 21 216 18",
  "M6 15 C 28 15 40 27 68 20 C 98 13 114 7 144 16 C 172 24 190 28 214 16",
  "M4 22 C 26 22 42 9 74 15 C 106 21 122 31 154 19 C 180 9 196 8 216 16",
];

function strokes(d, tone) {
  const shared = {
    d,
    fill: "none",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    vectorEffect: "non-scaling-stroke",
  };

  if (tone === "duo") {
    return (
      <>
        <path {...shared} stroke={NAVY} strokeWidth="1.15" transform="translate(0 3.2)" />
        <path {...shared} stroke={GOLD} strokeWidth="1.35" />
      </>
    );
  }

  return <path {...shared} stroke={tone === "navy" ? NAVY : GOLD} strokeWidth="1.25" />;
}

export default function WaveDivider({ tone = "gold", path = 0, length = "full", className = "" }) {
  const index = Math.abs(path) % wide.length;
  const isShort = length === "short";

  const size = isShort
    ? "block h-8 w-44 sm:w-52"
    : length === "rule"
      ? "block h-4 w-full sm:h-5"
      : "block h-8 w-full sm:h-9";

  const svgClass = `${size} overflow-visible ${className}`.trim();

  if (isShort) {
    return (
      <svg
        viewBox="0 0 220 40"
        preserveAspectRatio="none"
        className={svgClass}
        aria-hidden="true"
        focusable="false"
      >
        {strokes(short[index % short.length], tone)}
      </svg>
    );
  }

  return (
    <div className="block w-full" aria-hidden="true">
      <svg
        viewBox="0 0 390 40"
        preserveAspectRatio="none"
        className={`${svgClass} sm:hidden`}
        focusable="false"
      >
        {strokes(narrow[index], tone)}
      </svg>
      <svg
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        className={`${svgClass} hidden sm:block`}
        focusable="false"
      >
        {strokes(wide[index], tone)}
      </svg>
    </div>
  );
}
