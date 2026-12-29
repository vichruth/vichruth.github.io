export const PRECISION_LEVELS = ["fp32", "fp16", "int8", "int4"] as const;
export type PrecisionLevel = (typeof PRECISION_LEVELS)[number];

const STORAGE_KEY = "precision-level";

function isPrecisionLevel(value: string | null): value is PrecisionLevel {
  return value !== null && (PRECISION_LEVELS as readonly string[]).includes(value);
}

function readStoredPrecision(): PrecisionLevel {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (isPrecisionLevel(raw)) return raw;
  } catch {
    // Storage may be disabled in private browsing; default cleanly to FP32.
  }
  const attr = document.documentElement.getAttribute("data-precision");
  return isPrecisionLevel(attr) ? attr : "fp32";
}

function storePrecision(level: PrecisionLevel): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, level);
  } catch {
    // Ignore storage quota or sandbox restrictions.
  }
}

export function mountPrecisionDial(): void {
  const dial = document.getElementById("precision-dial");
  const live = document.getElementById("precision-live");
  if (!dial) return;

  const buttons = Array.from(dial.querySelectorAll<HTMLButtonElement>(".dial-btn"));
  if (buttons.length === 0) return;

  const apply = (level: PrecisionLevel, announce: boolean) => {
    document.documentElement.setAttribute("data-precision", level);
    storePrecision(level);

    for (const btn of buttons) {
      const selected = btn.dataset.level === level;
      btn.setAttribute("aria-checked", String(selected));
      btn.tabIndex = selected ? 0 : -1;
    }

    if (announce && live) {
      live.textContent = `Precision mode set to ${level.toUpperCase()}.`;
    }
  };

  apply(readStoredPrecision(), false);

  for (let i = 0; i < buttons.length; i++) {
    const btn = buttons[i]!;
    btn.addEventListener("click", () => {
      const level = btn.dataset.level ?? null;
      if (isPrecisionLevel(level)) {
        apply(level, true);
      }
    });

    btn.addEventListener("keydown", (ev) => {
      let next = -1;
      if (ev.key === "ArrowRight" || ev.key === "ArrowDown") next = (i + 1) % buttons.length;
      else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") next = (i - 1 + buttons.length) % buttons.length;
      else if (ev.key === "Home") next = 0;
      else if (ev.key === "End") next = buttons.length - 1;
      if (next < 0) return;
      ev.preventDefault();
      const target = buttons[next];
      const level = target?.dataset.level ?? null;
      if (target && isPrecisionLevel(level)) {
        apply(level, true);
        target.focus();
      }
    });
  }
}
