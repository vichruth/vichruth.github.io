export type BugId = "bnneck" | "shape" | "loss";

export interface BugSpec {
  id: BugId;
  nodeLabel: string;
  brokenLine: string;
  fixedLine: string;
  explanation: string;
}

export const SILENT_BUGS: readonly BugSpec[] = [
  {
    id: "bnneck",
    nodeLabel: "BNNECK",
    brokenLine: "Q: pre · G: post",
    fixedLine: "Q: post · G: post",
    explanation:
      "Query and gallery embeddings were taken from different points relative to the BNNeck, so cosine similarity couldn't compare them.",
  },
  {
    id: "shape",
    nodeLabel: "EVAL MATRIX",
    brokenLine: "[3368, 2]",
    fixedLine: "[3368, 768]",
    explanation:
      "Evaluation extracted a [3368, 2] feature matrix instead of [3368, 768].",
  },
  {
    id: "loss",
    nodeLabel: "LOSS",
    brokenLine: "L = L_tri + L_attr",
    fixedLine: "L = L_id + L_tri + L_attr",
    explanation:
      "The primary identity loss term was missing from the total loss.",
  },
];

/** Pure readout rule: stays strictly at 0.3% until all three bugs are fixed. */
export function computeReadoutPercent(fixed: ReadonlySet<BugId>): number {
  return fixed.size === SILENT_BUGS.length ? 92 : 0.3;
}

export function mountSilentFailure(container: HTMLElement): void {
  const fixed = new Set<BugId>();
  let animRaf = 0;
  let displayedText = "0.3%";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const render = () => {
    const allFixed = fixed.size === SILENT_BUGS.length;
    const isBnFixed = fixed.has("bnneck");
    const isShapeFixed = fixed.has("shape");
    const isLossFixed = fixed.has("loss");

    const nodeAttrs = (id: BugId, isFixed: boolean) => {
      const cls = isFixed ? "sf-node is-fixed" : "sf-node is-bug";
      return `class="${cls}" role="button" tabindex="0" data-bug="${id}" aria-pressed="${isFixed}"`;
    };

    const statusText = allFixed
      ? "3/3 fixed · all pipeline invariants aligned"
      : `${fixed.size}/3 fixed · readout remains 0.3% until all 3 are fixed`;

    const bugList = SILENT_BUGS.map((bug) => {
      const isFixed = fixed.has(bug.id);
      return `
        <li class="sf-log-item ${isFixed ? "is-fixed" : ""}">
          <span class="sf-log-state">${isFixed ? "FIXED" : "BUG"}</span>
          <span>
            <strong>${bug.nodeLabel}:</strong>
            ${isFixed ? bug.explanation : `Inspect &amp; click <code>${bug.nodeLabel}</code> (${bug.brokenLine}).`}
          </span>
        </li>`;
    }).join("");

    container.innerHTML = `
      <div class="sf-shell">
        <div class="sf-top">
          <div class="sf-readout-block">
            <span class="mono-label">${allFixed ? "final result on Market-1501" : "silent failure readout"}</span>
            <div class="sf-readout ${allFixed ? "is-fixed" : ""}" id="sf-readout-val">Rank-1: ${displayedText}</div>
            <span class="mono-label">${statusText}</span>
          </div>
          <div class="sf-loss-wrap">
            <span class="mono-label">loss curve · illustrative (no errors raised)</span>
            <svg viewBox="0 0 260 66" class="sf-loss-svg" role="img" aria-label="Calm downward-sloping illustrative loss curve that shows no warning despite the 0.3% Rank-1 failure">
              <path d="M8,56 L252,56" stroke="currentColor" opacity="0.22" />
              <path d="M8,8 L8,56" stroke="currentColor" opacity="0.22" />
              <path d="M10,13 C55,28 110,38 175,46 C208,50 232,52 250,53" fill="none" stroke="currentColor" stroke-width="1.8" />
              <circle cx="250" cy="53" r="3" fill="${allFixed ? "#1F8A8A" : "#A82E08"}" />
            </svg>
          </div>
        </div>

        <div class="diagram-scroll-hint mono-label">← scroll pipeline horizontally →</div>
        <div class="sf-diagram-scroll">
          <svg viewBox="0 0 680 120" class="sf-pipeline-svg" aria-label="Interactive TransReID tensor pipeline: click BNNECK, EVAL MATRIX, and LOSS to fix bugs">
            <defs>
              <marker id="sf-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0,0 L8,4 L0,8 z" fill="currentColor" />
              </marker>
            </defs>

            <g class="sf-static-node">
              <rect x="8" y="24" width="114" height="62" />
              <text x="65" y="49" text-anchor="middle" class="sf-t-title">ViT-B/16</text>
              <text x="65" y="67" text-anchor="middle" class="sf-t-sub">TransReID</text>
            </g>

            <line x1="122" y1="55" x2="152" y2="55" class="sf-edge ${isBnFixed ? "is-fixed" : ""}" marker-end="url(#sf-arr)" />

            <g ${nodeAttrs("bnneck", isBnFixed)} aria-label="BNNeck query and gallery split point — ${isBnFixed ? "fixed" : "click to fix"}">
              <rect x="156" y="24" width="144" height="62" />
              <text x="228" y="48" text-anchor="middle" class="sf-t-title">BNNECK</text>
              <text x="228" y="66" text-anchor="middle" class="sf-t-sub">${isBnFixed ? "Q: post · G: post" : "Q: pre · G: post"}</text>
              <text x="228" y="102" text-anchor="middle" class="sf-t-tag">${isBnFixed ? "FIXED" : "CLICK TO FIX"}</text>
            </g>

            <line x1="300" y1="55" x2="330" y2="55" class="sf-edge ${isShapeFixed ? "is-fixed" : ""}" marker-end="url(#sf-arr)" />

            <g ${nodeAttrs("shape", isShapeFixed)} aria-label="Evaluation feature matrix shape — ${isShapeFixed ? "fixed" : "click to fix"}">
              <rect x="334" y="24" width="148" height="62" />
              <text x="408" y="48" text-anchor="middle" class="sf-t-title">EVAL MATRIX</text>
              <text x="408" y="66" text-anchor="middle" class="sf-t-sub">${isShapeFixed ? "[3368, 768]" : "[3368, 2]"}</text>
              <text x="408" y="102" text-anchor="middle" class="sf-t-tag">${isShapeFixed ? "FIXED" : "CLICK TO FIX"}</text>
            </g>

            <line x1="482" y1="55" x2="512" y2="55" class="sf-edge ${isLossFixed ? "is-fixed" : ""}" marker-end="url(#sf-arr)" />

            <g ${nodeAttrs("loss", isLossFixed)} aria-label="Total training loss terms — ${isLossFixed ? "fixed" : "click to fix"}">
              <rect x="516" y="24" width="156" height="62" />
              <text x="594" y="48" text-anchor="middle" class="sf-t-title">LOSS</text>
              <text x="594" y="66" text-anchor="middle" class="sf-t-sub">${isLossFixed ? "L_id + L_tri + L_attr" : "L_tri + L_attr"}</text>
              <text x="594" y="102" text-anchor="middle" class="sf-t-tag">${isLossFixed ? "FIXED" : "CLICK TO FIX"}</text>
            </g>
          </svg>
        </div>

        <ul class="sf-log" aria-live="polite">
          ${bugList}
        </ul>

        <div class="sf-actions">
          <button type="button" class="btn ${allFixed ? "" : "btn-signal"}" id="sf-show-btn" ${allFixed ? "disabled" : ""}>
            Just show me
          </button>
          <button type="button" class="btn" id="sf-reset-btn" ${fixed.size === 0 ? "disabled" : ""}>
            Reset bugs
          </button>
        </div>
      </div>
    `;

    const bindBug = (el: Element) => {
      const id = el.getAttribute("data-bug") as BugId | null;
      if (!id) return;
      const activate = () => {
        if (fixed.has(id)) return;
        fixed.add(id);
        onStateChange();
      };
      el.addEventListener("click", activate);
      el.addEventListener("keydown", (ev) => {
        const ke = ev as KeyboardEvent;
        if (ke.key === "Enter" || ke.key === " ") {
          ke.preventDefault();
          activate();
        }
      });
    };

    container.querySelectorAll("[data-bug]").forEach(bindBug);

    container.querySelector("#sf-show-btn")?.addEventListener("click", () => {
      for (const bug of SILENT_BUGS) fixed.add(bug.id);
      onStateChange();
    });

    container.querySelector("#sf-reset-btn")?.addEventListener("click", () => {
      cancelAnimationFrame(animRaf);
      fixed.clear();
      displayedText = "0.3%";
      render();
    });
  };

  const countUpTo92 = () => {
    cancelAnimationFrame(animRaf);
    if (reducedMotion) {
      displayedText = "92%";
      render();
      return;
    }
    const start = performance.now();
    const duration = 900;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = 0.3 + (92 - 0.3) * eased;
      displayedText = t < 1 ? `${val.toFixed(1)}%` : "92%";
      const readoutEl = container.querySelector("#sf-readout-val");
      if (readoutEl) readoutEl.textContent = `Rank-1: ${displayedText}`;
      if (t < 1) {
        animRaf = requestAnimationFrame(step);
      }
    };
    animRaf = requestAnimationFrame(step);
  };

  const onStateChange = () => {
    const next = computeReadoutPercent(fixed);
    if (next === 92) {
      displayedText = reducedMotion ? "92%" : "0.3%";
      render();
      countUpTo92();
    } else {
      displayedText = "0.3%";
      render();
    }
  };

  render();
}
