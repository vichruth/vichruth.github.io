import { PORTFOLIO, type ProjectItem } from "../data.ts";
import { sharedTags, tagCosineSimilarity } from "../utils/cosine.ts";

export function mountProjectReid(): void {
  const grid = document.getElementById("project-grid");
  const statusBar = document.getElementById("reid-status-bar");
  const statusText = document.getElementById("reid-status-text");
  const resetBtn = document.getElementById("reid-reset-btn");
  if (!grid) return;

  const projectsById = new Map<string, ProjectItem>(
    PORTFOLIO.projects.map((p) => [p.id, p])
  );
  const originalOrder = PORTFOLIO.projects.map((p) => p.id);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let queryId: string | null = null;

  const updateCards = (nextOrder: string[]) => {
    const cards = Array.from(grid.querySelectorAll<HTMLElement>(".project-box"));
    const firstRects = new Map<string, DOMRect>();
    for (const card of cards) {
      const id = card.dataset.projectId;
      if (id) firstRects.set(id, card.getBoundingClientRect());
    }

    // Reorder DOM nodes
    for (const id of nextOrder) {
      const card = cards.find((c) => c.dataset.projectId === id);
      if (card) grid.appendChild(card);
    }

    const queryProj = queryId ? projectsById.get(queryId) : undefined;

    // Update similarity badges, shared tags, and active query state
    for (const id of nextOrder) {
      const card = cards.find((c) => c.dataset.projectId === id);
      const proj = projectsById.get(id);
      if (!card || !proj) continue;

      const isQuery = id === queryId;
      card.classList.toggle("is-query", isQuery);
      card.classList.toggle("is-ranked", queryProj !== undefined && !isQuery);
      card.setAttribute("aria-pressed", String(isQuery));

      const detEl = card.querySelector<HTMLElement>(".det-label");
      const btnEl = card.querySelector<HTMLButtonElement>(".reid-query-btn");
      const simSlot = card.querySelector<HTMLElement>(".reid-sim-badge");

      if (!queryProj) {
        const origIdx = originalOrder.indexOf(id);
        if (detEl) detEl.textContent = `DET-${String(origIdx + 1).padStart(2, "0")}`;
        if (simSlot) {
          simSlot.hidden = true;
          simSlot.textContent = "";
        }
        if (btnEl) btnEl.textContent = "Query";
        card.querySelectorAll(".tag-pill").forEach((el) => el.classList.remove("is-shared"));
      } else if (isQuery) {
        if (detEl) detEl.textContent = "QUERY";
        if (simSlot) {
          simSlot.hidden = false;
          simSlot.textContent = "1.00 · query";
        }
        if (btnEl) btnEl.textContent = "Clear";
        card.querySelectorAll(".tag-pill").forEach((el) => el.classList.add("is-shared"));
      } else {
        const sim = tagCosineSimilarity(queryProj.tags, proj.tags);
        const matches = new Set(sharedTags(queryProj.tags, proj.tags).map((t) => t.toLowerCase()));
        if (detEl) detEl.textContent = `SIM ${sim.toFixed(2)}`;
        if (simSlot) {
          simSlot.hidden = false;
          simSlot.textContent = `${sim.toFixed(2)} tag similarity`;
        }
        if (btnEl) btnEl.textContent = "Set query";
        card.querySelectorAll<HTMLElement>(".tag-pill").forEach((el) => {
          const t = (el.textContent ?? "").trim().toLowerCase();
          el.classList.toggle("is-shared", matches.has(t));
        });
      }
    }

    if (statusBar && statusText) {
      if (queryProj) {
        statusText.textContent = `Query: ${queryProj.name} · re-ranked by cosine tag similarity`;
        if (resetBtn instanceof HTMLButtonElement) resetBtn.hidden = false;
      } else {
        statusText.textContent = "Click any project box to make it the query and re-rank by tag similarity.";
        if (resetBtn instanceof HTMLButtonElement) resetBtn.hidden = true;
      }
    }

    if (reducedMotion) return;

    // FLIP animate cards smoothly into their new gallery positions
    for (const card of cards) {
      const id = card.dataset.projectId;
      if (!id) continue;
      const first = firstRects.get(id);
      if (!first) continue;
      const last = card.getBoundingClientRect();
      const dx = first.left - last.left;
      const dy = first.top - last.top;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) continue;

      card.style.transition = "none";
      card.style.transform = `translate(${dx}px, ${dy}px)`;
      void card.offsetWidth;
      card.style.transition = "transform 420ms var(--ease-precision)";
      card.style.transform = "";
    }
  };

  const selectQuery = (id: string | null) => {
    queryId = queryId === id ? null : id;
    if (!queryId) {
      updateCards(originalOrder);
      return;
    }
    const queryProj = projectsById.get(queryId);
    if (!queryProj) return;

    const ranked = [...PORTFOLIO.projects]
      .sort((a, b) => {
        if (a.id === queryId) return -1;
        if (b.id === queryId) return 1;
        const diff = tagCosineSimilarity(queryProj.tags, b.tags) - tagCosineSimilarity(queryProj.tags, a.tags);
        if (Math.abs(diff) > 1e-6) return diff;
        return originalOrder.indexOf(a.id) - originalOrder.indexOf(b.id);
      })
      .map((p) => p.id);

    updateCards(ranked);
  };

  grid.querySelectorAll<HTMLElement>(".project-box").forEach((card) => {
    const id = card.dataset.projectId;
    if (!id) return;

    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-pressed", "false");

    card.addEventListener("click", (ev) => {
      // Never intercept outbound source links
      if ((ev.target as Element | null)?.closest("a")) return;
      selectQuery(id);
    });

    card.addEventListener("keydown", (ev) => {
      if (ev.target !== card) return;
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        selectQuery(id);
      }
    });
  });

  resetBtn?.addEventListener("click", () => {
    queryId = null;
    updateCards(originalOrder);
  });
}
