import { observeVisibility } from "../utils/visibility.ts";

type SeatState = "gaze" | "drowsy" | "hand";

interface Seat {
  row: number;
  col: number;
  state: SeatState;
  windowCounts: Record<SeatState, number>;
}

const ROWS = 4;
const COLS = 6;
// 10x speed: 1 real second = 10 simulated seconds (scan every 10 s, aggregate every 60 s)
const SIM_SPEED = 10;
const SCAN_INTERVAL_SIM_S = 10;
const AGG_INTERVAL_SIM_S = 60;

const STATE_COLOR: Record<SeatState, string> = {
  gaze: "#1F8A8A",
  drowsy: "#2D1B69",
  hand: "#F2C53D",
};

// Deterministic synthetic seed so initial frames are stable and reproducible
function seededRand(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function mountClassroomSim(container: HTMLElement): void {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rand = seededRand(202607);

  container.innerHTML = `
    <div class="cls-shell">
      <div class="cls-head-bar">
        <span class="mono-label"><strong>SIMULATION</strong> · synthetic data only · no real faces</span>
        <span class="mono-label" id="cls-speed-label">10× speed · 10 s scan · 60 s agg</span>
      </div>
      <div class="cls-canvas-wrap">
        <canvas id="classroom-canvas" class="classroom-canvas" aria-label="Overhead synthetic classroom seat grid scanned by a single camera every 10 simulated seconds"></canvas>
      </div>
      <div class="cls-legend">
        <span class="cls-leg-item"><i style="background:${STATE_COLOR.gaze}"></i>gaze</span>
        <span class="cls-leg-item"><i style="background:${STATE_COLOR.drowsy}"></i>drowsy</span>
        <span class="cls-leg-item"><i style="background:${STATE_COLOR.hand}"></i>hand raised</span>
        <button type="button" class="btn cls-toggle-btn" id="cls-play-btn">${reducedMotion ? "Play simulation" : "Pause"}</button>
      </div>
      <div class="cls-stats" aria-live="polite">
        <div><span class="mono-label">SIM CLOCK</span><strong id="cls-clock">00:00</strong></div>
        <div><span class="mono-label">SCANS (10 s)</span><strong id="cls-scans">0 / 6</strong></div>
        <div><span class="mono-label">LAST 60 s WINDOW</span><strong id="cls-agg">waiting…</strong></div>
      </div>
    </div>
  `;

  const canvas = container.querySelector<HTMLCanvasElement>("#classroom-canvas");
  const playBtn = container.querySelector<HTMLButtonElement>("#cls-play-btn");
  const clockEl = container.querySelector<HTMLElement>("#cls-clock");
  const scansEl = container.querySelector<HTMLElement>("#cls-scans");
  const aggEl = container.querySelector<HTMLElement>("#cls-agg");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const seats: Seat[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const roll = rand();
      const state: SeatState = roll < 0.72 ? "gaze" : roll < 0.88 ? "drowsy" : "hand";
      seats.push({
        row: r,
        col: c,
        state,
        windowCounts: { gaze: 0, drowsy: 0, hand: 0 },
      });
    }
  }

  let running = !reducedMotion;
  let visible = true;
  let simSeconds = 0;
  let lastScanStep = 0;
  let lastAggStep = 0;
  let aggFlash = 0;
  let rafId = 0;
  let lastFrameMs = performance.now();
  let width = 640;
  let height = 210;
  let dpr = 1;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(260, Math.round(rect.width || 640));
    height = width < 440 ? 186 : 212;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.style.height = `${height}px`;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    draw();
  };

  const sampleTransitions = () => {
    for (const seat of seats) {
      const p = rand();
      if (p < 0.24) {
        const next = rand();
        seat.state = next < 0.68 ? "gaze" : next < 0.86 ? "drowsy" : "hand";
      }
      seat.windowCounts[seat.state]++;
    }
  };

  const commitAggregate = () => {
    let g = 0;
    let d = 0;
    let h = 0;
    for (const seat of seats) {
      g += seat.windowCounts.gaze;
      d += seat.windowCounts.drowsy;
      h += seat.windowCounts.hand;
      seat.windowCounts = { gaze: 0, drowsy: 0, hand: 0 };
    }
    const total = Math.max(1, g + d + h);
    if (aggEl) {
      aggEl.textContent = `${Math.round((g / total) * 100)}% gaze · ${Math.round((d / total) * 100)}% drowsy · ${Math.round((h / total) * 100)}% hand`;
    }
    aggFlash = 1;
  };

  const updateHud = () => {
    const mm = String(Math.floor(simSeconds / 60)).padStart(2, "0");
    const ss = String(Math.floor(simSeconds % 60)).padStart(2, "0");
    if (clockEl) clockEl.textContent = `${mm}:${ss}`;
    const inWindow = Math.floor((simSeconds % AGG_INTERVAL_SIM_S) / SCAN_INTERVAL_SIM_S);
    if (scansEl) scansEl.textContent = `${inWindow} / 6`;
  };

  const draw = () => {
    const prec = document.documentElement.getAttribute("data-precision") || "fp32";
    const isInt4 = prec === "int4";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    // Room frame
    ctx.fillStyle = isInt4 ? "#EAE4D3" : "#E2DCCD";
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = aggFlash > 0.05 ? "#FF4D1F" : "#0E0E10";
    ctx.lineWidth = aggFlash > 0.05 ? 2.5 : 1.2;
    ctx.setLineDash(isInt4 ? [] : [5, 4]);
    ctx.strokeRect(8, 12, width - 16, height - 20);
    ctx.setLineDash([]);

    // Overhead camera centered on top wall
    const camX = width / 2;
    const camY = 14;
    const scanPhase = (simSeconds % SCAN_INTERVAL_SIM_S) / SCAN_INTERVAL_SIM_S;
    const sweepAngle = Math.PI * (0.16 + 0.68 * (0.5 - 0.5 * Math.cos(scanPhase * Math.PI * 2)));
    const coneSpan = 0.24;
    const beamLen = height * 1.15;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(camX, camY);
    ctx.lineTo(camX + Math.cos(sweepAngle - coneSpan) * beamLen, camY + Math.sin(sweepAngle - coneSpan) * beamLen);
    ctx.lineTo(camX + Math.cos(sweepAngle + coneSpan) * beamLen, camY + Math.sin(sweepAngle + coneSpan) * beamLen);
    ctx.closePath();
    ctx.fillStyle = `rgba(255, 77, 31, ${isInt4 ? 0.14 : 0.09})`;
    ctx.fill();
    ctx.restore();

    // Camera chip
    ctx.fillStyle = "#0E0E10";
    ctx.fillRect(camX - 24, 5, 48, 15);
    ctx.fillStyle = "#EDE8DC";
    ctx.font = '600 9px "IBM Plex Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("CAM 01", camX, 12.5);

    // Seat grid
    const padX = Math.max(24, width * 0.08);
    const padTop = 38;
    const padBot = 24;
    const cellW = (width - padX * 2) / COLS;
    const cellH = (height - padTop - padBot) / ROWS;
    const deskW = Math.min(54, cellW * 0.72);
    const deskH = Math.min(24, cellH * 0.68);
    const dotR = Math.max(5, Math.min(7.5, deskH * 0.34));

    for (const seat of seats) {
      const cx = padX + (seat.col + 0.5) * cellW;
      const cy = padTop + (seat.row + 0.5) * cellH;
      const dx = cx - camX;
      const dy = cy - camY;
      const seatAngle = Math.atan2(dy, dx);
      const inBeam = Math.abs(seatAngle - sweepAngle) < coneSpan;

      ctx.fillStyle = "#EDE8DC";
      ctx.strokeStyle = inBeam ? "#FF4D1F" : "rgba(14,14,16,0.34)";
      ctx.lineWidth = inBeam ? 1.5 : 1;
      ctx.fillRect(cx - deskW / 2, cy - deskH / 2, deskW, deskH);
      ctx.strokeRect(cx - deskW / 2, cy - deskH / 2, deskW, deskH);

      ctx.fillStyle = STATE_COLOR[seat.state];
      if (isInt4) {
        ctx.fillRect(cx - dotR, cy - dotR, dotR * 2, dotR * 2);
      } else {
        ctx.beginPath();
        ctx.arc(cx, cy, dotR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle geometric state signifier (no faces)
      if (seat.state === "hand") {
        ctx.strokeStyle = "#0E0E10";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(cx + dotR + 3, cy + 3);
        ctx.lineTo(cx + dotR + 3, cy - 6);
        ctx.stroke();
      } else if (seat.state === "gaze") {
        ctx.fillStyle = "#EDE8DC";
        ctx.fillRect(cx - 1.5, cy - dotR + 1.5, 3, 2.5);
      } else {
        ctx.fillStyle = "#EDE8DC";
        ctx.fillRect(cx - 3.5, cy - 0.8, 7, 1.6);
      }
    }

    if (aggFlash > 0.05) {
      ctx.fillStyle = "rgba(255,77,31,0.92)";
      ctx.fillRect(width - 154, height - 28, 140, 18);
      ctx.fillStyle = "#0E0E10";
      ctx.font = '600 9px "IBM Plex Mono", monospace';
      ctx.textAlign = "center";
      ctx.fillText("60 s AGGREGATED", width - 84, height - 19);
    }
  };

  const tick = (now: number) => {
    if (!running || !visible) return;
    const dt = Math.min(0.08, Math.max(0.001, (now - lastFrameMs) / 1000));
    lastFrameMs = now;
    simSeconds += dt * SIM_SPEED;
    aggFlash = Math.max(0, aggFlash - dt * 1.4);

    const scanStep = Math.floor(simSeconds / SCAN_INTERVAL_SIM_S);
    if (scanStep > lastScanStep) {
      lastScanStep = scanStep;
      sampleTransitions();
    }

    const aggStep = Math.floor(simSeconds / AGG_INTERVAL_SIM_S);
    if (aggStep > lastAggStep) {
      lastAggStep = aggStep;
      commitAggregate();
    }

    updateHud();
    draw();
    rafId = requestAnimationFrame(tick);
  };

  const syncLoop = () => {
    cancelAnimationFrame(rafId);
    if (running && visible) {
      lastFrameMs = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  };

  playBtn?.addEventListener("click", () => {
    running = !running;
    playBtn.textContent = running ? "Pause" : "Play simulation";
    syncLoop();
  });

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const stopVis = observeVisibility(canvas, (isVis) => {
    visible = isVis;
    syncLoop();
  });

  // Seed one initial scan readout so frame 0 isn't blank
  sampleTransitions();
  updateHud();
  resize();
  syncLoop();

  window.addEventListener("pagehide", () => {
    stopVis();
    ro.disconnect();
    cancelAnimationFrame(rafId);
  });
}
