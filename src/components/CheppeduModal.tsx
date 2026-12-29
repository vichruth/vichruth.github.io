import { useEffect, useRef, useState } from "react";
import { Check, Copy, ExternalLink, X } from "lucide-react";
import type { Project } from "../types";

interface CheppeduModalProps {
  project: Project | null;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export default function CheppeduModal({ project, onClose, onNotify }: CheppeduModalProps) {
  const plateRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !plateRef.current) return;

      const focusable = plateRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = null;
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  const handleCopyCode = async () => {
    if (!project.codeHighlight) return;
    try {
      await navigator.clipboard.writeText(project.codeHighlight.code);
      setCopied(true);
      onNotify(`SNIPPET COPIED // ${project.codeHighlight.filename}`);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify("CLIPBOARD BLOCKED — SELECT CODE MANUALLY");
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cheppedu-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div ref={plateRef} className="plinth plinth-corners modal-plate">
        <div className="modal-header">
          <div>
            <div className="modal-subtitle">{project.tag}</div>
            <h3 id="cheppedu-modal-title" className="modal-title">
              {project.title}
            </h3>
            <p className="modal-tagline">{project.subtitle}</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ESC <X size={13} aria-hidden="true" />
          </button>
        </div>

        <div className="modal-body">
          <div>
            <div className="modal-section-label">Architectural Breakdown</div>
            <p className="modal-text">{project.breakdown}</p>
          </div>

          <div>
            <div className="modal-section-label">Key Metrics &amp; Outcomes</div>
            <div className="modal-metrics">
              {project.metrics.map((m) => (
                <div className="modal-metric-item" key={m.label}>
                  <span className="modal-metric-val">{m.value}</span>
                  <span className="modal-metric-lbl">{m.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="modal-section-label">Highlights</div>
            <ul className="detail-list">
              {project.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>

          {project.codeHighlight && (
            <div className="modal-code-wrap">
              <div className="modal-code-head">
                <span>{project.codeHighlight.filename}</span>
                <button type="button" className="modal-copy-btn" onClick={handleCopyCode}>
                  {copied ? (
                    <>
                      <Check size={12} aria-hidden="true" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={12} aria-hidden="true" /> Copy
                    </>
                  )}
                </button>
              </div>
              <pre className="modal-code-pre">
                <code>{project.codeHighlight.code}</code>
              </pre>
            </div>
          )}

          <div>
            <div className="modal-section-label">Stack &amp; Tooling</div>
            <div className="project-stack" style={{ borderTop: "none", paddingTop: 0 }}>
              {project.techStack.map((tech) => (
                <span className="stack-chip" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {(project.githubUrl || project.demoUrl) && (
            <div className="modal-links">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-plinth btn-plinth--primary btn-plinth--compact"
                >
                  View Source <ExternalLink size={13} aria-hidden="true" />
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-plinth btn-plinth--ghost btn-plinth--compact"
                >
                  Live Demo <ExternalLink size={13} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
