import { PORTFOLIO } from "../data.ts";

interface SkillMatch {
  label: string;
  section: string;
  href: string;
}

// Explicit aliases bridging project lowercase tags <-> display skill tokens (no guesses!)
const TAG_ALIAS: Record<string, readonly string[]> = {
  "fp16/int8/4-bit quantization": ["quantization"],
  "onnx runtime": ["onnx"],
  "lora/peft": ["lora"],
  "android inference": ["android"],
  "raspberry pi": ["edge"],
  "opencv": ["vision"],
  "mediapipe": ["vision"],
  "yolo": ["vision"],
};

function findMatchesForSkill(skill: string): SkillMatch[] {
  const norm = skill.trim().toLowerCase();
  const tagTargets = new Set<string>([norm, ...(TAG_ALIAS[norm] ?? [])]);
  const out: SkillMatch[] = [];

  for (const r of PORTFOLIO.research) {
    if (r.stack.some((s) => s.trim().toLowerCase() === norm)) {
      out.push({ label: r.institution, section: "Research", href: "#research" });
    }
  }

  for (const p of PORTFOLIO.projects) {
    if (p.tags.some((t) => tagTargets.has(t.trim().toLowerCase()))) {
      out.push({ label: p.name, section: "Project", href: "#projects" });
    }
  }

  const allRoles = [PORTFOLIO.featuredIndustry, ...PORTFOLIO.trainingLog];
  for (const role of allRoles) {
    if (role.skills.some((s) => s.trim().toLowerCase() === norm)) {
      out.push({ label: role.org, section: "Work", href: "#work" });
    }
  }

  return out;
}

export function mountSkillMatrix(): void {
  const matrix = document.getElementById("skill-matrix");
  const panel = document.getElementById("skill-match-panel");
  if (!matrix || !panel) return;

  const tokens = Array.from(matrix.querySelectorAll<HTMLElement>(".token"));
  let lockedSkill: string | null = null;

  const showSkill = (skill: string | null) => {
    for (const tok of tokens) {
      const name = tok.dataset.skill ?? "";
      tok.classList.toggle("is-active", name === skill);
      tok.setAttribute("aria-pressed", String(name === lockedSkill));
    }

    if (!skill) {
      panel.innerHTML = `<span class="mono-label">Hover, focus, or tap any skill token to highlight where I used it.</span>`;
      return;
    }

    const matches = findMatchesForSkill(skill);
    if (matches.length === 0) {
      panel.innerHTML = `<span class="mono-label"><strong>${skill}</strong> — core toolkit (no tagged entry in this view).</span>`;
      return;
    }

    const links = matches
      .map(
        (m) =>
          `<a class="skill-match-chip" href="${m.href}"><span>${m.label}</span><small>${m.section}</small></a>`
      )
      .join("");
    panel.innerHTML = `<span class="mono-label"><strong>${skill}</strong> · ${matches.length} match${matches.length === 1 ? "" : "es"}</span><div class="skill-match-list">${links}</div>`;
  };

  for (const tok of tokens) {
    const skill = tok.dataset.skill ?? tok.textContent?.trim() ?? "";
    tok.dataset.skill = skill;
    tok.setAttribute("role", "button");
    tok.setAttribute("tabindex", "0");
    tok.setAttribute("aria-pressed", "false");

    tok.addEventListener("pointerenter", () => {
      if (!lockedSkill) showSkill(skill);
    });
    tok.addEventListener("focus", () => {
      if (!lockedSkill) showSkill(skill);
    });
    tok.addEventListener("click", () => {
      lockedSkill = lockedSkill === skill ? null : skill;
      showSkill(lockedSkill ?? skill);
    });
    tok.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        lockedSkill = lockedSkill === skill ? null : skill;
        showSkill(lockedSkill);
      }
    });
  }

  matrix.addEventListener("pointerleave", () => {
    if (!lockedSkill) showSkill(null);
  });

  showSkill(null);
}
