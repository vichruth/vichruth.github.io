import { useEffect, useState } from "react";
import { Bell, Flame, Menu, Sun, X } from "lucide-react";
import { profile } from "../data";
import { PuliMudraMark } from "./TempleMotifs";

export const NAV_ITEMS = [
  { id: "meikeerthi", label: "Meikeerthi", sub: "About" },
  { id: "sirpangal", label: "Sirpangal", sub: "Projects" },
  { id: "kalvettu", label: "Kalvettu", sub: "Experience" },
  { id: "kalaigal", label: "Kalaigal", sub: "Skills" },
  { id: "virudhugal", label: "Virudhugal", sub: "Research & Honors" },
  { id: "karuvarai", label: "Karuvarai", sub: "Contact" },
] as const;

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  activeSection: string;
  onChime: () => void;
}

export default function Navbar({
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  activeSection,
  onChime,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 960) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="site-nav">
        <div className="container nav-inner">
          <a
            href="#srivimana"
            className="nav-brand"
            aria-label={`${profile.name} Home`}
            onClick={onChime}
          >
            <PuliMudraMark />
            <span>{profile.name}</span>
          </a>

          <nav aria-label="Primary Navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link ${activeSection === item.id ? "is-active" : ""}`}
                    onClick={onChime}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-controls">
            <button
              type="button"
              className="control-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "Olai Chuvadi light" : "Maalai Deepam dark"} theme`}
            >
              {theme === "dark" ? (
                <Flame size={15} aria-hidden="true" />
              ) : (
                <Sun size={15} aria-hidden="true" />
              )}
              <span className="control-label">
                {theme === "dark" ? "Maalai Deepam" : "Olai Chuvadi"}
              </span>
            </button>

            <button
              type="button"
              className="control-btn"
              aria-pressed={soundEnabled}
              aria-label="Toggle Temple Bell Sound"
              onClick={onToggleSound}
            >
              <Bell size={15} aria-hidden="true" />
              <span className="control-label">Mani: {soundEnabled ? "On" : "Off"}</span>
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <nav
        id="mobile-nav-drawer"
        className={`mobile-drawer ${menuOpen ? "is-open" : ""}`}
        aria-label="Mobile Navigation"
        aria-hidden={!menuOpen}
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`nav-link ${activeSection === item.id ? "is-active" : ""}`}
            onClick={() => {
              onChime();
              setMenuOpen(false);
            }}
          >
            <span>{item.label}</span>
            <span className="mobile-drawer__sub">{item.sub}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
