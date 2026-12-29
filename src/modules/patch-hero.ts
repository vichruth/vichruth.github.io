import { observeVisibility } from "../utils/visibility.ts";

interface RGB {
  r: number;
  g: number;
  b: number;
}

// Section 3 attention heatmap ramp: #2D1B69 -> #1F8A8A -> #F2C53D -> #FF4D1F
const HEAT_STOPS: readonly RGB[] = [
  { r: 45, g: 27, b: 105 },
  { r: 31, g: 138, b: 138 },
  { r: 242, g: 197, b: 61 },
  { r: 255, g: 77, b: 31 },
];

const INTRO_DURATION_MS = 1100;
const IDLE_DELAY_MS = 2200;

function sampleHeat(t: number): RGB {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (HEAT_STOPS.length - 1);
  const idx = Math.min(HEAT_STOPS.length - 2, Math.floor(scaled));
  const frac = scaled - idx;
  const a = HEAT_STOPS[idx]!;
  const b = HEAT_STOPS[idx + 1]!;
  return {
    r: Math.round(a.r + (b.r - a.r) * frac),
    g: Math.round(a.g + (b.g - a.g) * frac),
    b: Math.round(a.b + (b.b - a.b) * frac),
  };
}

function currentPrecision(): string {
  return document.documentElement.getAttribute("data-precision") || "fp32";
}

function patchSizeForWidth(width: number): number {
  const p = currentPrecision();
  const base = width < 480 ? 15 : width < 900 ? 19 : 22;
  if (p === "int4") return Math.round(base * 1.65);
  if (p === "int8") return Math.round(base * 1.25);
  return base;
}

export function mountPatchHero(text: string): void {
  const stage = document.querySelector<HTMLElement>(".hero-name-stage");
  const heading = stage?.querySelector<HTMLHeadingElement>(".hero-name");
  const canvas = stage?.querySelector<HTMLCanvasElement>("#patch-hero-canvas");
  const skipBtn = stage?.querySelector<HTMLButtonElement>("#skip-intro-btn");
  const figMeta = document.getElementById("hero-fig-meta");
  if (!stage || !heading || !canvas) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    canvas.hidden = true;
    if (skipBtn) skipBtn.hidden = true;
    if (figMeta) figMeta.textContent = "ViT-B/16 PATCHES · STATIC (REDUCED MOTION)";
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const sharpCanvas = document.createElement("canvas");
  const sharpCtx = sharpCanvas.getContext("2d", { willReadFrequently: true });
  if (!sharpCtx) return;

  // Hide real HTML heading visually while keeping it intact for screen readers and SEO
  heading.classList.add("sr-only");
  stage.classList.add("has-patch-canvas");
  canvas.hidden = false;
  if (figMeta) figMeta.textContent = "ViT-B/16 · HOVER OR DRAG";

  let width = 0;
  let height = 0;
  let dpr = 1;
  let patchSize = 22;
  let cols = 0;
  let rows = 0;
  let energies = new Float32Array(0);
  let avgAlpha = new Float32Array(0);
  let avgR = new Uint8Array(0);
  let avgG = new Uint8Array(0);
  let avgB = new Uint8Array(0);
  let subGrid = new Uint8Array(0); // 4x4 luminance buckets per patch for coarse->sharp transition

  let pointerX = -999;
  let pointerY = -999;
  let lastPointerMs = -IDLE_DELAY_MS;
  let introStartMs = performance.now();
  let introDone = false;
  let active = true;
  let rafId = 0;
  let lastFrameMs = performance.now();
  let lastPrecision = currentPrecision();

  const buildBuffers = () => {
    const rect = stage.getBoundingClientRect();
    width = Math.max(240, Math.round(rect.width));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    patchSize = patchSizeForWidth(width);
    const baseText = text.endsWith(".") ? text.slice(0, -1) : text;
    // Size dynamically so the name fills the patch stage across desktop and 360px mobile
    const probeSize = 100;
    sharpCtx.font = `800 ${probeSize}px "Bricolage Grotesque", system-ui, sans-serif`;
    const probeW = Math.max(1, sharpCtx.measureText(text).width);
    const targetW = width - (width < 480 ? 24 : 44);
    const fontSize = Math.max(48, Math.min(210, (targetW / probeW) * probeSize));
    height = Math.max(120, Math.round(fontSize * 1.24));

    stage.style.minHeight = `${height}px`;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    // Draw sharp reference text in logical CSS pixels for clean patch averaging
    sharpCanvas.width = width;
    sharpCanvas.height = height;
    sharpCtx.clearRect(0, 0, width, height);
    sharpCtx.font = `800 ${fontSize}px "Bricolage Grotesque", system-ui, sans-serif`;
    sharpCtx.textBaseline = "middle";
    sharpCtx.textAlign = "left";

    const dotWidth = sharpCtx.measureText(".").width;
    const textWidth = sharpCtx.measureText(baseText).width;
    const fullW = textWidth + dotWidth;
    const scaleX = fullW > targetW ? targetW / fullW : 1;
    const startX = Math.max(10, (width - fullW * scaleX) / 2);

    sharpCtx.save();
    sharpCtx.translate(startX, height * 0.54);
    sharpCtx.scale(scaleX, 1);
    sharpCtx.fillStyle = "#0E0E10";
    sharpCtx.fillText(baseText, 0, 0);
    sharpCtx.fillStyle = "#FF4D1F";
    sharpCtx.fillText(".", textWidth, 0);
    sharpCtx.restore();

    const img = sharpCtx.getImageData(0, 0, width, height).data;
    cols = Math.ceil(width / patchSize);
    rows = Math.ceil(height / patchSize);
    const count = cols * rows;
    energies = new Float32Array(count);
    avgAlpha = new Float32Array(count);
    avgR = new Uint8Array(count);
    avgG = new Uint8Array(count);
    avgB = new Uint8Array(count);
    subGrid = new Uint8Array(count * 16);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const x0 = c * patchSize;
        const y0 = r * patchSize;
        const pw = Math.min(patchSize, width - x0);
        const ph = Math.min(patchSize, height - y0);

        let sumA = 0;
        let sumR = 0;
        let sumG = 0;
        let sumB = 0;
        let n = 0;

        for (let y = y0; y < y0 + ph; y++) {
          for (let x = x0; x < x0 + pw; x++) {
            const p = (y * width + x) * 4;
            const a = img[p + 3] ?? 0;
            if (a > 8) {
              const wa = a / 255;
              sumR += (img[p] ?? 0) * wa;
              sumG += (img[p + 1] ?? 0) * wa;
              sumB += (img[p + 2] ?? 0) * wa;
              sumA += wa;
            }
            n++;
          }
        }

        const totalPx = Math.max(1, n);
        avgAlpha[idx] = sumA / totalPx;
        if (sumA > 0) {
          avgR[idx] = Math.min(255, Math.round(sumR / sumA));
          avgG[idx] = Math.min(255, Math.round(sumG / sumA));
          avgB[idx] = Math.min(255, Math.round(sumB / sumA));
        }

        // Precompute 4x4 sub-patch coverage for intermediate coarse resolution
        for (let sy = 0; sy < 4; sy++) {
          for (let sx = 0; sx < 4; sx++) {
            const sx0 = x0 + Math.floor((sx * pw) / 4);
            const sx1 = Math.max(sx0 + 1, x0 + Math.floor(((sx + 1) * pw) / 4));
            const sy0 = y0 + Math.floor((sy * ph) / 4);
            const sy1 = Math.max(sy0 + 1, y0 + Math.floor(((sy + 1) * ph) / 4));
            let sA = 0;
            let sN = 0;
            for (let y = sy0; y < Math.min(height, sy1); y++) {
              for (let x = sx0; x < Math.min(width, sx1); x++) {
                sA += img[(y * width + x) * 4 + 3] ?? 0;
                sN++;
              }
            }
            subGrid[idx * 16 + sy * 4 + sx] = Math.round(sA / Math.max(1, sN));
          }
        }
      }
    }
  };

  const finishIntro = () => {
    introDone = true;
    if (skipBtn) skipBtn.hidden = true;
  };

  skipBtn?.addEventListener("click", () => {
    finishIntro();
    // Seed a crisp reveal wave on the center of the name
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        energies[r * cols + c] = 0.78;
      }
    }
  });

  const updatePointer = (ev: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    pointerX = ev.clientX - rect.left;
    pointerY = ev.clientY - rect.top;
    lastPointerMs = performance.now();
  };

  canvas.addEventListener("pointermove", updatePointer, { passive: true });
  canvas.addEventListener("pointerdown", updatePointer, { passive: true });
  canvas.addEventListener("pointerleave", () => {
    pointerX = -999;
    pointerY = -999;
  });

  const renderFrame = (now: number) => {
    if (!active) return;

    const prec = currentPrecision();
    if (prec !== lastPrecision) {
      lastPrecision = prec;
      buildBuffers();
    }

    const dt = Math.min(0.08, Math.max(0.001, (now - lastFrameMs) / 1000));
    lastFrameMs = now;

    const introElapsed = now - introStartMs;
    const introProgress = introDone ? 1 : Math.min(1, introElapsed / INTRO_DURATION_MS);
    if (!introDone && introProgress >= 1) {
      finishIntro();
    }

    // Attention head position: intro sweep -> user cursor/drag -> gentle idle scan path
    let headX = pointerX;
    let headY = pointerY;
    let headRadius = patchSize * (width < 480 ? 3.8 : 4.8);

    if (!introDone) {
      headX = introProgress * (width + headRadius * 0.6) - headRadius * 0.3;
      headY = height * 0.52 + Math.sin(introProgress * Math.PI * 2) * (height * 0.14);
      headRadius = patchSize * 5.2;
    } else if (now - lastPointerMs > IDLE_DELAY_MS || pointerX < 0) {
      const t = now * 0.00055;
      headX = width * (0.5 + 0.41 * Math.sin(t));
      headY = height * (0.5 + 0.24 * Math.sin(t * 2.1 + 0.6));
      headRadius = patchSize * (width < 480 ? 3.6 : 4.4);
    }

    const rSq = headRadius * headRadius;
    const decayRate = prec === "int4" ? 1.85 : 1.1;
    const decay = Math.exp(-dt * decayRate);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const gridLineColor = prec === "int4" ? "rgba(14,14,16,0.22)" : "rgba(14,14,16,0.09)";

    for (let r = 0; r < rows; r++) {
      const y = r * patchSize;
      const cy = y + patchSize * 0.5;
      const ph = Math.min(patchSize, height - y);
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const x = c * patchSize;
        const cx = x + patchSize * 0.5;
        const pw = Math.min(patchSize, width - x);

        const dx = cx - headX;
        const dy = cy - headY;
        const distSq = dx * dx + dy * dy;

        let e = energies[idx]! * decay;
        if (distSq < rSq) {
          const strength = 1 - Math.sqrt(distSq) / headRadius;
          const boosted = strength * strength * 0.95 + strength * 0.35;
          if (boosted > e) e = Math.min(1, boosted);
        }
        // Intro wave leaves a light baseline clarity behind it so name is legible within 1.1s
        if (!introDone && cx < headX && e < 0.38) {
          e = 0.38;
        }
        energies[idx] = e;

        // Quantize displayed energy in INT8/INT4 modes
        const eDisplay =
          prec === "int4"
            ? Math.round(e * 3) / 3
            : prec === "int8"
              ? Math.round(e * 7) / 7
              : e;

        const baseA = avgAlpha[idx]!;

        // 1. Soft attention heatmap background tint (strictly on active patches)
        if (eDisplay > 0.06) {
          const heat = sampleHeat(eDisplay);
          const alpha = eDisplay * (baseA > 0.08 ? 0.24 : 0.14);
          ctx.fillStyle = `rgba(${heat.r},${heat.g},${heat.b},${alpha.toFixed(3)})`;
          ctx.fillRect(x, y, pw, ph);
        }

        // 2. Token content resolution: coarse 1x1 block -> 4x4 sub-patches -> sharp glyph slice
        if (baseA > 0.015) {
          if (eDisplay >= 0.42 || (introDone && eDisplay >= 0.28)) {
            ctx.drawImage(sharpCanvas, x, y, pw, ph, x, y, pw, ph);
          } else if (eDisplay >= 0.12) {
            const subW = pw / 4;
            const subH = ph / 4;
            const rr = avgR[idx]!;
            const gg = avgG[idx]!;
            const bb = avgB[idx]!;
            for (let sy = 0; sy < 4; sy++) {
              for (let sx = 0; sx < 4; sx++) {
                const sA = subGrid[idx * 16 + sy * 4 + sx]! / 255;
                if (sA > 0.08) {
                  ctx.fillStyle = `rgba(${rr},${gg},${bb},${Math.min(1, sA * 1.15).toFixed(3)})`;
                  ctx.fillRect(x + sx * subW, y + sy * subH, Math.ceil(subW), Math.ceil(subH));
                }
              }
            }
          } else {
            // Coarse ViT token embedding (2x2 sub-patches after intro so name stays readable in <10s)
            const rr = avgR[idx]!;
            const gg = avgG[idx]!;
            const bb = avgB[idx]!;
            if (!introDone) {
              const pad = Math.max(1, Math.round(patchSize * 0.06));
              ctx.fillStyle = `rgba(${rr},${gg},${bb},${Math.min(0.95, baseA * 1.45).toFixed(3)})`;
              ctx.fillRect(x + pad, y + pad, Math.max(1, pw - pad * 2), Math.max(1, ph - pad * 2));
            } else {
              const subW = pw / 2;
              const subH = ph / 2;
              for (let sy = 0; sy < 2; sy++) {
                for (let sx = 0; sx < 2; sx++) {
                  const base = idx * 16 + sy * 8 + sx * 2;
                  const sA =
                    (subGrid[base]! +
                      subGrid[base + 1]! +
                      subGrid[base + 4]! +
                      subGrid[base + 5]!) /
                    (4 * 255);
                  if (sA > 0.08) {
                    ctx.fillStyle = `rgba(${rr},${gg},${bb},${Math.min(1, sA * 1.2).toFixed(3)})`;
                    ctx.fillRect(x + sx * subW, y + sy * subH, Math.ceil(subW) - 0.5, Math.ceil(subH) - 0.5);
                  }
                }
              }
            }
          }
        }

        // 3. Faint patch grid rule — thicker/sharper on hot attended patches
        ctx.strokeStyle =
          eDisplay > 0.55 ? "rgba(255,77,31,0.34)" : gridLineColor;
        ctx.lineWidth = eDisplay > 0.55 ? 1 : 0.7;
        ctx.strokeRect(x + 0.35, y + 0.35, pw - 0.7, ph - 0.7);
      }
    }

    rafId = requestAnimationFrame(renderFrame);
  };

  const startLoop = () => {
    cancelAnimationFrame(rafId);
    lastFrameMs = performance.now();
    rafId = requestAnimationFrame(renderFrame);
  };

  const ro = new ResizeObserver(() => {
    buildBuffers();
  });
  ro.observe(stage);

  const stopVis = observeVisibility(stage, (visible) => {
    active = visible;
    if (visible) {
      startLoop();
    } else {
      cancelAnimationFrame(rafId);
    }
  });

  // Wait for Bricolage Grotesque so canvas patch sampling captures the real display font
  const init = () => {
    buildBuffers();
    introStartMs = performance.now();
    if (skipBtn) skipBtn.hidden = false;
    startLoop();
  };

  if (document.fonts?.ready) {
    void document.fonts.ready.then(init);
  } else {
    init();
  }

  // Expose minimal cleanup for potential HMR
  window.addEventListener("pagehide", () => {
    stopVis();
    ro.disconnect();
    cancelAnimationFrame(rafId);
  });
}
