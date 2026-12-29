import { useState, type MouseEvent } from "react";
import { Code2 } from "lucide-react";
import { projects } from "../data";
import type { Project, ProjectCategory } from "../types";

type FilterValue = "all" | ProjectCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "cv", label: "Computer Vision" },
  { value: "edge", label: "Edge AI" },
  { value: "systems", label: "Systems" },
];

interface PanchalohaGalleryProps {
  onSelectProject: (project: Project, trigger: HTMLElement | null) => void;
  onChime: () => void;
}

export default function PanchalohaGallery({ onSelectProject, onChime }: PanchalohaGalleryProps) {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [showArchive, setShowArchive] = useState(false);

  const matchingProjects =
    filter === "all" ? projects : projects.filter((p) => p.categories.includes(filter));

  const visibleProjects =
    filter === "all" && !showArchive
      ? matchingProjects.filter((p) => p.featured)
      : matchingProjects;

  const hiddenCount = projects.filter((p) => !p.featured).length;

  const handleCardMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--card-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--card-y", `${e.clientY - rect.top}px`);
  };

  return (
    <section id="sirpangal" className="section-block">
      <div className="container">
        <div className="section-header reveal">
          <span className="tamil-subtitle">சிற்பங்கள்</span>
          <h2 className="section-title">Panchaloha Gallery</h2>
          <p className="section-meta">
            02 // Cast Works &amp; Research Artifacts ({matchingProjects.length} shown)
          </p>
        </div>

        <div className="filter-bar reveal" role="tablist" aria-label="Filter projects by domain">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              role="tab"
              aria-selected={filter === f.value}
              className={`filter-plaque ${filter === f.value ? "is-active" : ""}`}
              onClick={() => {
                setFilter(f.value);
                onChime();
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              className="plinth plinth-corners project-card"
              aria-label={`Open details for ${project.title}`}
              onMouseMove={handleCardMove}
              onClick={(e) => onSelectProject(project, e.currentTarget)}
            >
              <div className="project-card__glow" aria-hidden="true" />
              <div className="project-card__kaavi" aria-hidden="true" />
              <div>
                <div className="project-top">
                  <span className="project-tag">{project.tag}</span>
                  <span className="project-index">{String(idx + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.summary}</p>
              </div>
              <div>
                <div className="project-stack">
                  {project.techStack.slice(0, 4).map((chip) => (
                    <span className="stack-chip" key={chip}>
                      {chip}
                    </span>
                  ))}
                </div>
                <div className="project-footer-row">
                  <span className="project-cta">Inspect Cheppedu &rarr;</span>
                  {project.codeHighlight && (
                    <span className="project-has-code">
                      <Code2 size={12} aria-hidden="true" />
                      Snippet
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>

        {filter === "all" && hiddenCount > 0 && (
          <div className="section-expand-wrap">
            <button
              type="button"
              className="btn-plinth btn-plinth--ghost btn-plinth--compact"
              onClick={() => {
                setShowArchive((prev) => !prev);
                onChime();
              }}
            >
              {showArchive
                ? "Show Featured Works (6)"
                : `View Full Archive (${hiddenCount} more)`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
