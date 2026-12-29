import type { RefObject } from "react";
import { FileText } from "lucide-react";
import { profile } from "../data";
import { SrivimanaSvg } from "./TempleMotifs";

interface HeroProps {
  vimanaRef: RefObject<SVGSVGElement | null>;
  onChime: () => void;
}

export default function Hero({ vimanaRef, onChime }: HeroProps) {
  return (
    <section id="srivimana" className="hero">
      <div className="hero-vimana-wrap" aria-hidden="true">
        <SrivimanaSvg svgRef={vimanaRef} className="hero-vimana-svg" />
      </div>

      <div className="container hero-content">
        <span className="hero-greeting">வணக்கம்</span>
        <h1 className="hero-name">{profile.name}</h1>
        <p className="hero-tagline">{profile.tagline}</p>
        <p className="hero-manifesto">{profile.manifesto}</p>
        <p className="hero-availability">
          <span className="hero-availability__dot" aria-hidden="true" />
          <span>{profile.availability}</span>
        </p>

        <div className="hero-actions">
          <a href="#sirpangal" className="btn-plinth btn-plinth--primary" onClick={onChime}>
            Explore Sirpangal
          </a>
          <a href="#karuvarai" className="btn-plinth btn-plinth--ghost" onClick={onChime}>
            Enter Karuvarai
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-plinth btn-plinth--ghost"
            onClick={onChime}
          >
            <FileText size={14} aria-hidden="true" />
            Résumé
          </a>
        </div>
      </div>

      <div className="hero-scroll-cue" aria-hidden="true">
        <span>வலம் · Scroll</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  );
}
