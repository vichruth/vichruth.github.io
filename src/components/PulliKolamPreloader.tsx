import { useEffect, useState } from "react";

/**
 * Brief Pulli Kolam entrance animation. Never waits on window.load (slow fonts
 * cannot trap the user), skips under prefers-reduced-motion, and plays once
 * per browser tab session.
 */
export default function PulliKolamPreloader() {
  const [phase, setPhase] = useState<"visible" | "fading" | "gone">(() => {
    if (typeof window === "undefined") return "gone";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "gone";
    try {
      if (sessionStorage.getItem("vichruth-kolam-seen") === "1") return "gone";
    } catch {
      // sessionStorage unavailable; still run once.
    }
    return "visible";
  });

  useEffect(() => {
    if (phase !== "visible") return;
    try {
      sessionStorage.setItem("vichruth-kolam-seen", "1");
    } catch {
      // Ignore storage failures.
    }

    const fadeTimer = window.setTimeout(() => setPhase("fading"), 920);
    const hideTimer = window.setTimeout(() => setPhase("gone"), 1500);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [phase]);

  if (phase === "gone") return null;

  return (
    <div
      className={`kolam-preloader ${phase === "fading" ? "is-hidden" : ""}`}
      aria-hidden="true"
    >
      <svg className="kolam-svg" viewBox="0 0 120 120" fill="none">
        <circle className="kolam-dot" cx="60" cy="24" r="2.6" />
        <circle className="kolam-dot" cx="24" cy="60" r="2.6" />
        <circle className="kolam-dot" cx="60" cy="60" r="2.6" />
        <circle className="kolam-dot" cx="96" cy="60" r="2.6" />
        <circle className="kolam-dot" cx="60" cy="96" r="2.6" />
        <path
          className="kolam-thread"
          d="M 60 8
             C 74 8, 78 24, 60 42
             C 42 60, 78 60, 96 42
             C 112 42, 112 78, 96 78
             C 78 60, 42 60, 60 78
             C 78 96, 74 112, 60 112
             C 46 112, 42 96, 60 78
             C 78 60, 42 60, 24 78
             C 8 78, 8 42, 24 42
             C 42 60, 78 60, 60 42
             C 42 24, 46 8, 60 8 Z"
        />
      </svg>
      <span className="preloader-caption">வணக்கம்</span>
    </div>
  );
}
