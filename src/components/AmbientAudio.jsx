import { useEffect, useRef, useState } from "react";

const SESSION_KEY = "themariaera_ambient_music";
const LEGACY_KEY = "themariaera_ambient_music";
const TARGET_VOLUME = 0.22;
const AUTO_FADE_MS = 2500;
const TOGGLE_FADE_IN_MS = 1500;
const FADE_OUT_MS = 600;
const UNLOCK_EVENTS = ["click", "touchend", "keydown"];
const UNLOCK_OPTIONS = { capture: true };

function readSessionPause() {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "muted";
  } catch {
    return false;
  }
}

function writeSessionPreference(value) {
  try {
    window.sessionStorage.setItem(SESSION_KEY, value);
  } catch {
    // Ignore storage failures and keep playback local to the visit.
  }
}

function clearLegacyPreference() {
  try {
    window.localStorage.removeItem(LEGACY_KEY);
  } catch {
    // A prior visit must not be able to block the first tap.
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
  const userPausedRef = useRef(false);
  const unlockArmedRef = useRef(false);
  const unlockHandlerRef = useRef(() => {});
  const startFromGestureRef = useRef(() => {});
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    let cancelled = false;
    clearLegacyPreference();
    userPausedRef.current = readSessionPause();

    const setVolume = (value) => {
      try {
        audio.volume = clampVolume(value);
      } catch {
        // iOS Safari treats HTMLMediaElement.volume as read-only.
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
      UNLOCK_EVENTS.forEach((type) => {
        window.removeEventListener(type, unlockHandlerRef.current, UNLOCK_OPTIONS);
      });
    };

    const armUnlock = () => {
      if (cancelled || unlockArmedRef.current || userPausedRef.current) return;
      unlockArmedRef.current = true;
      UNLOCK_EVENTS.forEach((type) => {
        window.addEventListener(type, unlockHandlerRef.current, UNLOCK_OPTIONS);
      });
    };

    const startFromGesture = (fadeMs, { resetVolume = true } = {}) => {
      if (cancelled || userPausedRef.current) return;
      cancelFade();
      if (resetVolume) setVolume(0);

      let playAttempt;
      try {
        playAttempt = audio.play();
      } catch {
        syncPlaying();
        if (!userPausedRef.current) armUnlock();
        return;
      }

      Promise.resolve(playAttempt)
        .then(() => {
          if (cancelled || userPausedRef.current) {
            audio.pause();
            syncPlaying();
            return;
          }
          disarmUnlock();
          fadeTo(TARGET_VOLUME, fadeMs);
          syncPlaying();
        })
        .catch(() => {
          syncPlaying();
          if (!userPausedRef.current) armUnlock();
        });
    };

    startFromGestureRef.current = startFromGesture;

    const resumeIfNeeded = () => {
      if (cancelled || userPausedRef.current || document.hidden) return;
      if (!audio.paused && !audio.ended) {
        if (readVolume() < TARGET_VOLUME - 0.01) fadeTo(TARGET_VOLUME, TOGGLE_FADE_IN_MS);
        return;
      }
      armUnlock();
      startFromGesture(TOGGLE_FADE_IN_MS, { resetVolume: audio.currentTime < 0.05 });
    };

    const unlock = (event) => {
      if (cancelled || userPausedRef.current || fromToggle(event)) return;
      if (!audio.paused && !audio.ended) {
        disarmUnlock();
        return;
      }
      startFromGesture(AUTO_FADE_MS);
    };

    unlockHandlerRef.current = unlock;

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
      startFromGesture(TOGGLE_FADE_IN_MS, { resetVolume: false });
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
      armUnlock();
      startFromGesture(AUTO_FADE_MS);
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

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused && !audio.ended) {
      userPausedRef.current = true;
      writeSessionPreference("muted");
      UNLOCK_EVENTS.forEach((type) => {
        window.removeEventListener(type, unlockHandlerRef.current, UNLOCK_OPTIONS);
      });
      unlockArmedRef.current = false;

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
        audio.pause();
        setIsPlaying(false);
      };

      fadeFrameRef.current = window.requestAnimationFrame(tick);
      return;
    }

    userPausedRef.current = false;
    writeSessionPreference("playing");
    startFromGestureRef.current(TOGGLE_FADE_IN_MS);
  };

  return (
    <>
      <audio ref={audioRef} loop preload="auto" playsInline src="/audio/apero-hour.mp3" />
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
