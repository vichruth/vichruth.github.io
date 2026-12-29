import { useState } from "react";
import { experiences } from "../data";

interface MandapamTimelineProps {
  onChime: () => void;
}

export default function MandapamTimeline({ onChime }: MandapamTimelineProps) {
  const [showAll, setShowAll] = useState(false);

  const visible = showAll ? experiences : experiences.filter((e) => e.featured);
  const extraCount = experiences.filter((e) => !e.featured).length;

  return (
    <section id="kalvettu" className="section-block">
      <div className="container">
        <div className="section-header reveal">
          <span className="tamil-subtitle">கல்வெட்டு</span>
          <h2 className="section-title">Kalvettu &amp; Cheppedu</h2>
          <p className="section-meta">03 // Reverse-Chronological Pillar Inscriptions</p>
        </div>

        <div className="mandapam-timeline">
          {visible.map((exp) => (
            <div className="pillar-entry" key={exp.id}>
              <div className="pillar-node" aria-hidden="true" />
              <div className="plinth cheppedu-card">
                <div className="cheppedu-meta-col">
                  <div className="cheppedu-date">{exp.period}</div>
                  {exp.highlightMetric && (
                    <div className="cheppedu-metric">
                      <strong>{exp.highlightMetric.value}</strong>
                      <span>{exp.highlightMetric.label}</span>
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="cheppedu-role">{exp.role}</h3>
                  <div className="cheppedu-org">
                    {exp.company} &bull; {exp.location}
                  </div>
                  <p className="cheppedu-summary">{exp.summary}</p>
                  <div className="cheppedu-tags">
                    {exp.technologies.map((tech) => (
                      <span className="stack-chip" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {extraCount > 0 && (
          <div className="section-expand-wrap">
            <button
              type="button"
              className="btn-plinth btn-plinth--ghost btn-plinth--compact"
              onClick={() => {
                setShowAll((prev) => !prev);
                onChime();
              }}
            >
              {showAll
                ? "Show Core Roles (6)"
                : `Show Campus & Earlier Roles (${extraCount} more)`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
