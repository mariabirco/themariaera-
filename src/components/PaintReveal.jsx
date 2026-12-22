import { useEffect, useMemo, useRef, useState } from "react";

function tokenize(text) {
  return text.split(/(\s+)/).filter((part) => part.length > 0);
}

function countWords(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function usePrefersReducedMotion() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return reduceMotion;
}

function PaintedWords({ text, startIndex = 0, painted, reduceMotion, slowCount = 0, pop = false }) {
  const tokens = useMemo(() => tokenize(text), [text]);
  let wordIndex = 0;

  return tokens.map((part, index) => {
    if (/^\s+$/.test(part)) {
      return <span key={`space-${index}`}>{part}</span>;
    }

    const current = wordIndex;
    wordIndex += 1;
    const globalIndex = startIndex + current;
    const shown = reduceMotion || globalIndex < painted;
    const slow = current < slowCount;

    return (
      <span
        key={`word-${index}`}
        className={`paint-word${pop ? " is-pop" : ""}${shown ? " is-painted" : ""}${slow ? " is-slow" : ""}`}
      >
        {part}
      </span>
    );
  });
}

export default function PaintReveal({
  as: Tag = "p",
  text,
  className = "",
  pace = "story",
  delay = 0,
  slowCount = 0,
  slowMs = 460,
  storyMs = 118,
  headingMs = 240,
}) {
  const ref = useRef(null);
  const wordCount = useMemo(() => countWords(text), [text]);
  const [painted, setPainted] = useState(0);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reduceMotion || prefersReducedMotion()) {
      setPainted(wordCount);
      return undefined;
    }

    const node = ref.current;
    if (!node || wordCount === 0) return undefined;

    let cancelled = false;
    let started = false;
    let timer = 0;
    let nextIndex = 0;

    const intervalFor = (index) => {
      if (pace === "heading") return headingMs;
      if (index < slowCount) return slowMs;
      return storyMs;
    };

    const paintNext = () => {
      if (cancelled) return;
      nextIndex += 1;
      setPainted((current) => Math.max(current, nextIndex));
      if (nextIndex < wordCount) {
        timer = window.setTimeout(paintNext, intervalFor(nextIndex));
      }
    };

    const start = () => {
      if (started || cancelled) return;
      started = true;
      timer = window.setTimeout(paintNext, delay);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          start();
          observer.disconnect();
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" },
    );

    if ("IntersectionObserver" in window) {
      observer.observe(node);
    } else {
      start();
    }

    return () => {
      cancelled = true;
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [delay, headingMs, pace, reduceMotion, slowCount, slowMs, storyMs, wordCount]);

  return (
    <Tag ref={ref} className={`paint-reveal ${className}`.trim()}>
      <PaintedWords
        text={text}
        painted={painted}
        reduceMotion={reduceMotion}
        slowCount={slowCount}
        pop={pace === "heading"}
      />
    </Tag>
  );
}

export function StoryNarrative({ paragraphs, openingLine, closingLine, insertAfter = -1, insert = null }) {
  const ref = useRef(null);
  const reduceMotion = usePrefersReducedMotion();
  const openingRest = paragraphs[0].slice(openingLine.length).trimStart();

  const blocks = useMemo(() => {
    const items = [
      {
        kind: "p",
        segments: [
          { text: openingLine, slowCount: countWords(openingLine), pace: "opening" },
          { text: openingRest, slowCount: 0, pace: "story" },
        ],
      },
      ...paragraphs.slice(1).map((text) => ({
        kind: "p",
        segments: [{ text, slowCount: 0, pace: "story" }],
      })),
      {
        kind: "lede",
        segments: [{ text: closingLine, slowCount: 0, pace: "heading" }],
      },
    ];

    let cursor = 0;
    return items.map((block) => ({
      ...block,
      segments: block.segments.map((segment) => {
        const startIndex = cursor;
        const words = countWords(segment.text);
        cursor += words;
        return { ...segment, startIndex, words };
      }),
    }));
  }, [closingLine, openingLine, openingRest, paragraphs]);

  const wordCount = useMemo(
    () => blocks.reduce((sum, block) => sum + block.segments.reduce((inner, segment) => inner + segment.words, 0), 0),
    [blocks],
  );

  const intervalFor = (index) => {
    if (index < countWords(openingLine)) return 580;
    if (index >= wordCount - countWords(closingLine)) return 340;
    return 132;
  };

  const [painted, setPainted] = useState(0);

  useEffect(() => {
    if (reduceMotion || prefersReducedMotion()) {
      setPainted(wordCount);
      return undefined;
    }

    const node = ref.current;
    if (!node || wordCount === 0) return undefined;

    let cancelled = false;
    let started = false;
    let timer = 0;
    let nextIndex = 0;
    let inViewFloor = 0;
    const openingCount = countWords(openingLine);

    const updateInViewFloor = () => {
      const words = node.querySelectorAll(".paint-word");
      const view = window.innerHeight || 1;
      let passed = 0;
      words.forEach((word, index) => {
        const top = word.getBoundingClientRect().top;
        if (top < 96) passed = index + 1;
        if (top < view * 0.92) {
          inViewFloor = Math.max(inViewFloor, index + 1);
        }
      });
      if (passed > nextIndex) {
        nextIndex = passed;
        setPainted((current) => Math.max(current, passed));
      }
    };

    const paintNext = () => {
      if (cancelled) return;
      updateInViewFloor();
      const catchingUp = nextIndex >= openingCount && nextIndex < inViewFloor;
      const step = catchingUp ? 4 : 1;
      nextIndex = Math.min(wordCount, nextIndex + step);
      setPainted((current) => Math.max(current, nextIndex));
      if (nextIndex < wordCount) {
        timer = window.setTimeout(paintNext, catchingUp ? 34 : intervalFor(nextIndex));
      }
    };

    const start = () => {
      if (started || cancelled) return;
      started = true;
      updateInViewFloor();
      timer = window.setTimeout(paintNext, 520);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          start();
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
    );

    if ("IntersectionObserver" in window) {
      observer.observe(node);
    } else {
      start();
    }

    const onScroll = () => {
      if (!started) return;
      updateInViewFloor();
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelled = true;
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, [closingLine, openingLine, reduceMotion, wordCount]);

  return (
    <div ref={ref} className="story-narrative">
      <div className="copy max-w-xl space-y-5 text-base text-navy sm:text-lg">
        {blocks
          .filter((block) => block.kind === "p")
          .map((block, blockIndex) => (
            <div key={`story-block-${blockIndex}`} className="story-block">
              <p>
                {block.segments.map((segment, segmentIndex) => (
                  <span key={`story-seg-${blockIndex}-${segmentIndex}`} className={segment.pace === "opening" ? "paint-opening" : undefined}>
                    {segmentIndex > 0 ? " " : null}
                    <PaintedWords
                      text={segment.text}
                      startIndex={segment.startIndex}
                      painted={painted}
                      reduceMotion={reduceMotion}
                      slowCount={segment.slowCount}
                    />
                  </span>
                ))}
              </p>
              {blockIndex === insertAfter ? insert : null}
            </div>
          ))}
      </div>
      {blocks
        .filter((block) => block.kind === "lede")
        .map((block) => (
          <p key="story-lede" className="lede mt-8 max-w-md">
            <PaintedWords
              text={block.segments[0].text}
              startIndex={block.segments[0].startIndex}
              painted={painted}
              reduceMotion={reduceMotion}
            />
          </p>
        ))}
    </div>
  );
}
