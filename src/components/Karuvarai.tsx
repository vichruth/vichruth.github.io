import { ExternalLink, FileText } from "lucide-react";
import { profile } from "../data";
import { AgalVilakkuSvg, PuliMudraSeal } from "./TempleMotifs";

interface KaruvaraiProps {
  onCopyEmail: () => void;
  onChime: () => void;
}

export default function Karuvarai({ onCopyEmail, onChime }: KaruvaraiProps) {
  return (
    <footer id="karuvarai" className="karuvarai">
      <div className="container sanctum-chamber reveal">
        <div className="deepam-wrap" aria-hidden="true">
          <div className="deepam-aura" />
          <AgalVilakkuSvg className="deepam-svg" />
        </div>

        <div className="section-header section-header--center" style={{ marginBottom: "0.25rem" }}>
          <span className="tamil-subtitle">கருவறை</span>
          <h2 className="section-title">Karuvarai</h2>
          <p className="section-meta">06 // Inner Sanctum &amp; Direct Dispatch</p>
        </div>

        <p className="karuvarai-desc">
          Open to <strong>ML / Computer Vision Research Internships</strong>,{" "}
          <strong>Edge AI &amp; Systems Engineering</strong> roles, and rigorous technical
          collaborations.
        </p>

        <p className="karuvarai-emails">
          {profile.email} &bull; {profile.secondaryEmail}
        </p>

        <div className="contact-actions">
          <button
            type="button"
            className="btn-plinth btn-plinth--primary"
            onClick={onCopyEmail}
          >
            Copy Email Address
          </button>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-plinth btn-plinth--ghost"
            onClick={onChime}
          >
            <FileText size={14} aria-hidden="true" />
            Download Résumé
          </a>
        </div>

        <nav className="social-strip" aria-label="External Profiles">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onChime}
          >
            GitHub <ExternalLink size={12} aria-hidden="true" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onChime}
          >
            LinkedIn <ExternalLink size={12} aria-hidden="true" />
          </a>
          <a
            href={profile.links.kaggle}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onChime}
          >
            Kaggle <ExternalLink size={12} aria-hidden="true" />
          </a>
          <a
            href={profile.links.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onChime}
          >
            LeetCode <ExternalLink size={12} aria-hidden="true" />
          </a>
        </nav>

        <blockquote className="kural-box">
          <p className="kural-tamil">
            தெய்வத்தான் ஆகா தெனினும் முயற்சிதன்
            <br />
            மெய்வருத்தக் கூலி தரும்.
          </p>
          <p className="kural-english">
            &ldquo;Even when fate withholds its favor, steadfast effort yields the true wage of its
            labor.&rdquo;
          </p>
          <cite className="kural-cite">— Thiruvalluvar &bull; Thirukkural 619</cite>
        </blockquote>

        <div className="footer-seal">
          <PuliMudraSeal className="puli-mudra-svg" />
          <p className="copyright">
            &copy; {new Date().getFullYear()} {profile.name} &bull; CRAFTED IN NEO-CHOLA MINIMALISM
          </p>
        </div>
      </div>
    </footer>
  );
}
