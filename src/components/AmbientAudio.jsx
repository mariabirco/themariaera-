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

function clampVolume(value) {
  return Math.min(1, Math.max(0, value));
}

export default function AmbientAudio() {
  const audioRef = useRef(null);
  const fadeFrameRef = useRef(0);
  const fadeGenRef = useRef(0);
  const userPausedRef = useRef(readPreference() === "muted");
  const unlockArmedRef = useRef(false);
  const resumeLockRef = useRef(false);
  const startPlaybackRef = useRef(async () => false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    let cancelled = false;

    const setVolume = (value) => {
      try {
        audio.volume = clampVolume(value);
      } catch {
        // Some mobile browsers treat volume as read-only.
      }
    };

    const readVolume = () => {
      try {
        return clampVolume(audio.volume);
      } catch {
        return TARGET_VOLUME;
      }
    };

    const syncPlaying = () => {
      setIsPlaying(!audio.paused && !audio.ended);
    };

    const cancelFade = () => {
      fadeGenRef.current += 1;
      if (fadeFrameRef.current) {
        window.cancelAnimationFrame(fadeFrameRef.current);
        fadeFrameRef.current = 0;
      }
    };

    const fadeTo = (target, duration, onDone) => {
      cancelFade();
      const gen = fadeGenRef.current;
      const start = readVolume();
      const started = performance.now();

      const tick = (now) => {
        if (cancelled || gen !== fadeGenRef.current) return;
        const progress = Math.min(1, Math.max(0, (now - started) / duration));
        setVolume(start + (target - start) * progress);
        if (progress < 1) {
          fadeFrameRef.current = window.requestAnimationFrame(tick);
          return;
        }
        fadeFrameRef.current = 0;
        onDone?.();
      };

      fadeFrameRef.current = window.requestAnimationFrame(tick);
    };

    const disarmUnlock = () => {
      if (!unlockArmedRef.current) return;
      unlockArmedRef.current = false;
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };

    const armUnlock = () => {
      if (cancelled || unlockArmedRef.current || userPausedRef.current) return;
      unlockArmedRef.current = true;
      window.addEventListener("pointerdown", unlock, { passive: true });
      window.addEventListener("keydown", unlock, { passive: true });
    };

    const startPlayback = async (fadeMs, { resetVolume = true } = {}) => {
      if (cancelled || userPausedRef.current) return false;
      cancelFade();
      if (resetVolume) setVolume(0);
      try {
        await audio.play();
        if (cancelled || userPausedRef.current) {
          audio.pause();
          syncPlaying();
          return false;
        }
        disarmUnlock();
        fadeTo(TARGET_VOLUME, fadeMs);
        syncPlaying();
        return true;
      } catch {
        syncPlaying();
        if (!userPausedRef.current) armUnlock();
        return false;
      }
    };

    startPlaybackRef.current = startPlayback;

    const resumeIfNeeded = () => {
      if (cancelled || userPausedRef.current || document.hidden || resumeLockRef.current) return;
      if (!audio.paused && !audio.ended) {
        if (readVolume() < TARGET_VOLUME - 0.01) fadeTo(TARGET_VOLUME, TOGGLE_FADE_IN_MS);
        return;
      }
      resumeLockRef.current = true;
      startPlayback(TOGGLE_FADE_IN_MS, { resetVolume: audio.currentTime < 0.05 }).finally(() => {
        resumeLockRef.current = false;
      });
    };

    function unlock(event) {
      if (cancelled || fromToggle(event) || userPausedRef.current) return;
      if (!audio.paused && !audio.ended) {
        disarmUnlock();
        return;
      }
      startPlayback(AUTO_FADE_MS);
    }

    const onPlay = () => {
      syncPlaying();
    };

    const onPause = () => {
      syncPlaying();
      if (!userPausedRef.current && !document.hidden) resumeIfNeeded();
    };

    const onEnded = () => {
      syncPlaying();
      if (userPausedRef.current) return;
      try {
        audio.currentTime = 0;
      } catch {
        // Ignore seek failures and still try to restart.
      }
      startPlayback(TOGGLE_FADE_IN_MS, { resetVolume: false });
    };

    const onError = () => {
      syncPlaying();
    };

    const onVisibility = () => {
      if (!document.hidden) resumeIfNeeded();
    };

    audio.addEventListener("play", onPlay);
    audio.addEventListener("playing", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pageshow", onVisibility);

    if (userPausedRef.current) {
      cancelFade();
      setVolume(0);
      audio.pause();
      syncPlaying();
    } else {
      startPlayback(AUTO_FADE_MS).then((started) => {
        if (!started && !cancelled) armUnlock();
      });
    }

    return () => {
      cancelled = true;
      disarmUnlock();
      cancelFade();
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("playing", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pageshow", onVisibility);
      audio.pause();
    };
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused && !audio.ended) {
      userPausedRef.current = true;
      writePreference("muted");
      const fadeOutThenPause = () => {
        audio.pause();
        setIsPlaying(false);
      };

      fadeGenRef.current += 1;
      if (fadeFrameRef.current) {
        window.cancelAnimationFrame(fadeFrameRef.current);
        fadeFrameRef.current = 0;
      }

      const gen = fadeGenRef.current;
      let start = TARGET_VOLUME;
      try {
        start = clampVolume(audio.volume);
      } catch {
        start = TARGET_VOLUME;
      }
      const started = performance.now();

      const tick = (now) => {
        if (gen !== fadeGenRef.current) return;
        const progress = Math.min(1, Math.max(0, (now - started) / FADE_OUT_MS));
        try {
          audio.volume = clampVolume(start + (0 - start) * progress);
        } catch {
          // Volume may be read-only; still pause after the fade window.
        }
        if (progress < 1) {
          fadeFrameRef.current = window.requestAnimationFrame(tick);
          return;
        }
        fadeFrameRef.current = 0;
        fadeOutThenPause();
      };

      fadeFrameRef.current = window.requestAnimationFrame(tick);
      return;
    }

    userPausedRef.current = false;
    writePreference("playing");
    await startPlaybackRef.current(TOGGLE_FADE_IN_MS);
  };

  return (
    <>
      <audio ref={audioRef} loop preload="metadata" playsInline src="/audio/ambient-jazz.mp3" />
      <button
        type="button"
        data-ambient-toggle=""
        className={`ambient-toggle${isPlaying ? " is-playing" : ""}`}
        aria-label={isPlaying ? "Pause ambient jazz" : "Play ambient jazz"}
        aria-pressed={isPlaying}
        onClick={toggle}
      >
        <span className={`ambient-wave${isPlaying ? " is-playing" : ""}`} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>
    </>
  );
}
