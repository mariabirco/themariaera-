import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "themariaera_ambient_music";
const TARGET_VOLUME = 0.22;
const AUTO_FADE_MS = 2500;
const TOGGLE_FADE_IN_MS = 1500;
const FADE_OUT_MS = 600;

function readPreference() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function writePreference(value) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Ignore storage failures and keep playback local to the visit.
  }
}

function fromToggle(event) {
  return Boolean(event?.target?.closest?.("[data-ambient-toggle]"));
}

export default function AmbientAudio() {
  const audioRef = useRef(null);
  const fadeRef = useRef(0);
  const playingRef = useRef(false);
  const [playing, setPlaying] = useState(false);

  const setPlayingState = (next) => {
    playingRef.current = next;
    setPlaying(next);
  };

  const cancelFade = () => {
    if (fadeRef.current) {
      window.cancelAnimationFrame(fadeRef.current);
      fadeRef.current = 0;
    }
  };

  const fadeTo = (audio, target, duration, onDone) => {
    cancelFade();
    const start = audio.volume;
    const started = performance.now();

    const tick = (now) => {
      const progress = Math.min(1, Math.max(0, (now - started) / duration));
      const nextVolume = start + (target - start) * progress;
      audio.volume = Math.min(1, Math.max(0, nextVolume));
      if (progress < 1) {
        fadeRef.current = window.requestAnimationFrame(tick);
        return;
      }
      fadeRef.current = 0;
      onDone?.();
    };

    fadeRef.current = window.requestAnimationFrame(tick);
  };

  const startPlayback = async (duration) => {
    const audio = audioRef.current;
    if (!audio) return false;

    audio.volume = 0;
    try {
      await audio.play();
      setPlayingState(true);
      fadeTo(audio, TARGET_VOLUME, duration);
      return true;
    } catch {
      setPlayingState(false);
      return false;
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    if (readPreference() === "muted") {
      audio.pause();
      audio.volume = 0;
      setPlayingState(false);
      return undefined;
    }

    let cancelled = false;
    let armed = false;

    const disarm = () => {
      if (!armed) return;
      armed = false;
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };

    const unlock = (event) => {
      if (cancelled || fromToggle(event) || playingRef.current) return;
      disarm();
      startPlayback(AUTO_FADE_MS);
    };

    const arm = () => {
      if (armed || cancelled) return;
      armed = true;
      window.addEventListener("pointerdown", unlock, { passive: true });
      window.addEventListener("keydown", unlock, { passive: true });
    };

    startPlayback(AUTO_FADE_MS).then((started) => {
      if (!started && !cancelled) arm();
    });

    return () => {
      cancelled = true;
      disarm();
      cancelFade();
      audio.pause();
    };
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playingRef.current && !audio.paused) {
      writePreference("muted");
      fadeTo(audio, 0, FADE_OUT_MS, () => {
        audio.pause();
        setPlayingState(false);
      });
      return;
    }

    writePreference("playing");
    await startPlayback(TOGGLE_FADE_IN_MS);
  };

  return (
    <>
      <audio ref={audioRef} loop preload="metadata" playsInline src="/audio/ambient-jazz.mp3" />
      <button
        type="button"
        data-ambient-toggle=""
        className="ambient-toggle"
        aria-label={playing ? "Pause ambient jazz" : "Play ambient jazz"}
        aria-pressed={playing}
        onClick={toggle}
      >
        <span className={`ambient-wave${playing ? " is-playing" : ""}`} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>
    </>
  );
}
