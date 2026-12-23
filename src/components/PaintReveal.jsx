import { useEffect, useMemo, useRef, useState } from "react";

function tokenize(text) {
  return text.split(/(\s+)/).filter((part) => part.length > 0);
}

function countWords(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

function wordsOf(text) {
  return text.split(/\s+/).filter(Boolean);
}

function delayAfterWord(word) {
  return /[.?!]["')\]]*$/.test(word) ? 130 : 60;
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
  enabled = true,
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

    if (!enabled) {
      setPainted(0);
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
  }, [delay, enabled, headingMs, pace, reduceMotion, slowCount, slowMs, storyMs, wordCount]);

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

export function StoryNarrative({ paragraphs, closingLine = "", insertAfter = -1, insert = null }) {
  const ref = useRef(null);
  const reduceMotion = usePrefersReducedMotion();

  const blocks = useMemo(() => {
    let cursor = 0;
    return paragraphs.map((text) => {
      const startIndex = cursor;
      const words = countWords(text);
      cursor += words;
      return {
        kind: "p",
        segments: [{ text, startIndex, words, slowCount: 0 }],
      };
    });
  }, [paragraphs]);

  const storyWords = useMemo(() => paragraphs.flatMap((text) => wordsOf(text)), [paragraphs]);
  const wordCount = storyWords.length;

  const [painted, setPainted] = useState(0);
  const [closingReady, setClosingReady] = useState(false);
  const [portraitReady, setPortraitReady] = useState(false);

  const portraitAfterWord = useMemo(() => {
    if (insertAfter < 0) return 0;
    return paragraphs.slice(0, insertAfter + 1).reduce((sum, text) => sum + countWords(text), 0);
  }, [insertAfter, paragraphs]);

  useEffect(() => {
    if (painted < wordCount) {
      setClosingReady(false);
      return undefined;
    }
    if (reduceMotion || prefersReducedMotion()) {
      setClosingReady(true);
      return undefined;
    }
    const timer = window.setTimeout(() => setClosingReady(true), 700);
    return () => window.clearTimeout(timer);
  }, [painted, reduceMotion, wordCount]);

  useEffect(() => {
    if (!insert || portraitAfterWord <= 0) {
      setPortraitReady(false);
      return undefined;
    }
    if (painted < portraitAfterWord) {
      setPortraitReady(false);
      return undefined;
    }
    if (reduceMotion || prefersReducedMotion()) {
      setPortraitReady(true);
      return undefined;
    }
    const timer = window.setTimeout(() => setPortraitReady(true), 700);
    return () => window.clearTimeout(timer);
  }, [insert, painted, portraitAfterWord, reduceMotion]);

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

    const syncScroll = () => {
      const words = node.querySelectorAll(".story-block .paint-word");
      let passed = 0;
      words.forEach((word, index) => {
        if (word.getBoundingClientRect().bottom < 88) passed = index + 1;
      });
      if (passed > nextIndex) {
        nextIndex = passed;
        setPainted((current) => Math.max(current, passed));
      }
    };

    const nextWordInView = () => {
      const words = node.querySelectorAll(".story-block .paint-word");
      const next = words[nextIndex];
      if (!next) return false;
      const view = window.innerHeight || 1;
      return next.getBoundingClientRect().top < view * 0.9;
    };

    const paintNext = () => {
      if (cancelled) return;
      syncScroll();
      if (nextIndex >= wordCount) return;
      if (!nextWordInView()) {
        timer = window.setTimeout(paintNext, 80);
        return;
      }
      const revealed = storyWords[nextIndex];
      nextIndex += 1;
      setPainted((current) => Math.max(current, nextIndex));
      if (nextIndex < wordCount) {
        timer = window.setTimeout(paintNext, delayAfterWord(revealed));
      }
    };

    const start = () => {
      if (started || cancelled) return;
      started = true;
      syncScroll();
      timer = window.setTimeout(paintNext, 180);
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
      syncScroll();
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelled = true;
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, [reduceMotion, storyWords, wordCount]);

  return (
    <div ref={ref} className="story-narrative">
      <div className="copy max-w-xl space-y-5 text-base text-navy sm:text-lg">
        {blocks
          .filter((block) => block.kind === "p")
          .map((block, blockIndex) => (
            <div key={`story-block-${blockIndex}`} className="story-block">
              <p>
                {block.segments.map((segment, segmentIndex) => (
                  <span key={`story-seg-${blockIndex}-${segmentIndex}`}>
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
              {blockIndex === insertAfter && insert ? (
                <div
                  className={`story-lorseene-birth${portraitReady ? " is-born" : ""}`}
                  aria-hidden={portraitReady ? undefined : true}
                >
                  {insert}
                </div>
              ) : null}
            </div>
          ))}
      </div>
      {closingLine ? (
        <p className="lede story-closing mt-10 max-w-md">
          <PaintReveal
            as="span"
            className="story-closing-text"
            text={closingLine}
            pace="heading"
            delay={160}
            enabled={closingReady}
          />
        </p>
      ) : null}
    </div>
  );
}
