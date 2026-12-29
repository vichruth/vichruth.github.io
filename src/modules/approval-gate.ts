import { PORTFOLIO } from "../data.ts";

type GateStage = "traveling" | "waiting" | "approved" | "edited" | "skipped";

export function mountApprovalGate(container: HTMLElement): void {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const phases = PORTFOLIO.automationPhases;
  let stage: GateStage = "waiting";
  let packetIndex = 6; // 0-indexed: 6 === "07 Human Gate"
  let timer = 0;

  const nodeX = (i: number) => 12 + i * 98;

  const render = () => {
    const nodes = phases
      .map((label, i) => {
        const x = nodeX(i);
        const isGate = i === 6;
        const isDispatch = i === 7;
        const fill =
          isGate
            ? stage === "waiting"
              ? "#FF4D1F"
              : "#0E0E10"
            : isDispatch && (stage === "approved" || stage === "edited")
              ? "#1F8A8A"
              : "#EDE8DC";
        const textFill =
          (isGate && stage !== "waiting") || (isDispatch && (stage === "approved" || stage === "edited"))
            ? "#EDE8DC"
            : "#0E0E10";
        return `
          <rect x="${x}" y="26" width="84" height="36" fill="${fill}" stroke="#0E0E10" stroke-width="${isGate ? "2" : "1.1"}" />
          <text x="${x + 42}" y="48" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.8" font-weight="${isGate ? "600" : "400"}" fill="${textFill}">${label}</text>
          ${i < 7 ? `<line x1="${x + 84}" y1="44" x2="${x + 98}" y2="44" stroke="#0E0E10" marker-end="url(#ag-arr)" />` : ""}
        `;
      })
      .join("");

    const skipActive = stage === "skipped";
    const packetCX = skipActive ? nodeX(6) - 22 : nodeX(packetIndex) + 42;
    const packetCY = skipActive ? 102 : 18;
    const packetColor =
      stage === "approved"
        ? "#1F8A8A"
        : stage === "edited"
          ? "#F2C53D"
          : stage === "skipped"
            ? "#2D1B69"
            : "#FF4D1F";

    const statusLine =
      stage === "traveling"
        ? `Packet moving through decoupled phase ${phases[packetIndex]}…`
        : stage === "waiting"
          ? "Paused at 07 Human Gate. No AI output reaches a customer without a person."
          : stage === "approved"
            ? "Approved by human reviewer → dispatched via 08 Dispatch."
            : stage === "edited"
              ? "Edited by human reviewer → revised draft dispatched via 08 Dispatch."
              : "Skipped by human reviewer → routed to archived queue (08 Dispatch never called).";

    const waiting = stage === "waiting";
    const decided = stage === "approved" || stage === "edited" || stage === "skipped";

    container.innerHTML = `
      <div class="ag-shell">
        <div class="ag-head">
          <span class="mono-label"><strong>HUMAN GATE</strong> · 8 event-driven decoupled phases</span>
          <span class="mono-label" id="ag-status-badge">${stage.toUpperCase()}</span>
        </div>

        <div class="diagram-scroll-hint mono-label">← scroll pipeline horizontally →</div>
        <div class="ag-scroll">
          <svg viewBox="0 0 800 130" class="ag-svg" role="img" aria-label="Eight-phase automation graph where a packet pauses at 07 Human Gate awaiting Approve, Edit, or Skip">
            <defs>
              <marker id="ag-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M0,0 L8,4 L0,8 z" fill="#0E0E10" />
              </marker>
            </defs>
            ${nodes}
            <line x1="${nodeX(6) + 42}" y1="62" x2="${nodeX(6) + 42}" y2="86" stroke="#0E0E10" stroke-dasharray="3 3" marker-end="url(#ag-arr)" />
            <rect x="${nodeX(6) - 10}" y="88" width="104" height="28" fill="${skipActive ? "#0E0E10" : "#EDE8DC"}" stroke="#0E0E10" stroke-dasharray="${skipActive ? "none" : "3 3"}" />
            <text x="${nodeX(6) + 42}" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.6" fill="${skipActive ? "#EDE8DC" : "#52504A"}">SKIPPED QUEUE</text>

            <g class="ag-packet" style="transform:translate(${packetCX}px, ${packetCY}px); transition: transform ${reducedMotion ? "0ms" : "340ms var(--ease-precision)"}">
              <circle r="7.5" fill="${packetColor}" stroke="#0E0E10" stroke-width="1.5" />
            </g>
          </svg>
        </div>

        <p class="ag-status" role="status" aria-live="polite">${statusLine}</p>

        <div class="ag-controls">
          <button type="button" class="btn btn-signal" data-ag-action="approve" ${waiting ? "" : "disabled"}>Approve</button>
          <button type="button" class="btn" data-ag-action="edit" ${waiting ? "" : "disabled"}>Edit</button>
          <button type="button" class="btn" data-ag-action="skip" ${waiting ? "" : "disabled"}>Skip</button>
          <button type="button" class="btn" data-ag-action="replay" ${decided ? "" : "disabled"}>Send next packet</button>
        </div>
      </div>
    `;

    container.querySelector('[data-ag-action="approve"]')?.addEventListener("click", () => {
      if (stage !== "waiting") return;
      packetIndex = 7;
      stage = "approved";
      render();
    });

    container.querySelector('[data-ag-action="edit"]')?.addEventListener("click", () => {
      if (stage !== "waiting") return;
      packetIndex = 7;
      stage = "edited";
      render();
    });

    container.querySelector('[data-ag-action="skip"]')?.addEventListener("click", () => {
      if (stage !== "waiting") return;
      packetIndex = 6;
      stage = "skipped";
      render();
    });

    container.querySelector('[data-ag-action="replay"]')?.addEventListener("click", () => {
      window.clearTimeout(timer);
      if (reducedMotion) {
        packetIndex = 6;
        stage = "waiting";
        render();
        return;
      }
      packetIndex = 0;
      stage = "traveling";
      render();
      const step = () => {
        if (packetIndex >= 6) {
          stage = "waiting";
          render();
          return;
        }
        packetIndex++;
        render();
        timer = window.setTimeout(step, 260);
      };
      timer = window.setTimeout(step, 260);
    });
  };

  render();
}
