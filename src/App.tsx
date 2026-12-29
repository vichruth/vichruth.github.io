import { useCallback, useEffect, useRef, useState } from "react";
import CheppeduModal from "./components/CheppeduModal";
import DarasuramSkills from "./components/DarasuramSkills";
import Hero from "./components/Hero";
import Karuvarai from "./components/Karuvarai";
import MandapamTimeline from "./components/MandapamTimeline";
import Meikeerthi from "./components/Meikeerthi";
import Navbar, { NAV_ITEMS } from "./components/Navbar";
import PanchalohaGallery from "./components/PanchalohaGallery";
import PulliKolamPreloader from "./components/PulliKolamPreloader";
import { KolamDivider } from "./components/TempleMotifs";
import Virudhugal from "./components/Virudhugal";
import { profile } from "./data";
import type { Project } from "./types";
import { playManiResonance } from "./utils/sound";

type Theme = "dark" | "light";

function getInitialTheme(): Theme {
  if (typeof document !== "undefined") {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") return attr;
  }
  return "dark";
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({
    message: "",
    visible: false,
  });

  const cursorRef = useRef<HTMLDivElement>(null);
  const vimanaRef = useRef<SVGSVGElement>(null);
  const wheelRef = useRef<SVGSVGElement>(null);
  const toastTimerRef = useRef<number | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const chime = useCallback(() => playManiResonance(soundEnabled), [soundEnabled]);

  const showToast = useCallback((message: string) => {
    setToast({ message, visible: true });
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", theme === "light" ? "#F2E9D8" : "#141210");
    try {
      localStorage.setItem("vichruth-theme", theme);
    } catch {
      // Ignore storage failures.
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    chime();
  };

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) playManiResonance(true);
      return next;
    });
  };

  const handleCopyEmail = async () => {
    chime();
    try {
      await navigator.clipboard.writeText(profile.email);
      showToast(`EMAIL COPIED // ${profile.email}`);
    } catch {
      showToast(`EMAIL // ${profile.email}`);
    }
  };

  const handleSelectProject = (project: Project, trigger: HTMLElement | null) => {
    lastTriggerRef.current = trigger;
    setSelectedProject(project);
    chime();
  };

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
    lastTriggerRef.current?.focus();
    lastTriggerRef.current = null;
  }, []);

  // Agal Vilakku cursor spotlight on fine-pointer devices only.
  useEffect(() => {
    const cursorEl = cursorRef.current;
    if (!cursorEl || !window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (e: MouseEvent) => {
      cursorEl.style.setProperty("--mouse-x", `${e.clientX}px`);
      cursorEl.style.setProperty("--mouse-y", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Scroll-driven Srivimana parallax & Darasuram wheel rotation (RAF-throttled).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ticking = false;

    const update = () => {
      const y = window.scrollY || 0;
      if (wheelRef.current) {
        wheelRef.current.style.transform = `rotate(${(y * 0.08).toFixed(2)}deg)`;
      }
      if (vimanaRef.current && y < window.innerHeight * 1.2) {
        vimanaRef.current.style.transform = `translateY(${(y * 0.14).toFixed(1)}px)`;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Stone-like reveal animations & active navigation highlighting.
  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );

    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

    const sectionIds = ["srivimana", ...NAV_ITEMS.map((item) => item.id)];
    const navObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length === 0) return;
        const id = visible[0].target.id;
        setActiveSection(id === "srivimana" ? "" : id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) navObserver.observe(el);
    });

    return () => {
      revealObserver.disconnect();
      navObserver.disconnect();
    };
  }, []);

  return (
    <>
      <div className="granite-grain" aria-hidden="true" />
      <div ref={cursorRef} className="agal-cursor" aria-hidden="true" />

      <PulliKolamPreloader />

      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        activeSection={activeSection}
        onChime={chime}
      />

      <main>
        <Hero vimanaRef={vimanaRef} onChime={chime} />
        <KolamDivider />
        <Meikeerthi />
        <KolamDivider />
        <PanchalohaGallery onSelectProject={handleSelectProject} onChime={chime} />
        <KolamDivider />
        <MandapamTimeline onChime={chime} />
        <KolamDivider />
        <DarasuramSkills wheelRef={wheelRef} />
        <KolamDivider />
        <Virudhugal />
        <KolamDivider />
        <Karuvarai onCopyEmail={handleCopyEmail} onChime={chime} />
      </main>

      <CheppeduModal project={selectedProject} onClose={handleCloseModal} onNotify={showToast} />

      <div
        className={`toast-plaque ${toast.visible ? "is-visible" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toast.message}
      </div>
    </>
  );
}
