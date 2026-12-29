import { PORTFOLIO } from "../data.ts";

function esc(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderSilentFailurePreview(): string {
  return `
    <div class="diagram-frame">
      <svg viewBox="0 0 640 165" role="img" aria-label="Simplified pipeline diagram showing evaluation matrix mismatch, BNNeck query/gallery mismatch, and missing identity loss">
        <defs>
          <marker id="arr-sf" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L8,4 L0,8 z" fill="#0E0E10" />
          </marker>
        </defs>
        <g font-family="IBM Plex Mono, monospace" font-size="11" fill="#0E0E10">
          <rect x="8" y="24" width="110" height="44" fill="#EDE8DC" stroke="#0E0E10" />
          <text x="63" y="43" text-anchor="middle" font-weight="600">ViT-B/16</text>
          <text x="63" y="59" text-anchor="middle" font-size="9.5" fill="#52504A">TransReID</text>

          <line x1="118" y1="46" x2="152" y2="46" stroke="#0E0E10" marker-end="url(#arr-sf)" />

          <rect x="156" y="24" width="124" height="44" fill="#EDE8DC" stroke="#A82E08" stroke-width="1.5" />
          <text x="218" y="43" text-anchor="middle" font-weight="600" fill="#A82E08">BNNECK</text>
          <text x="218" y="59" text-anchor="middle" font-size="9.5" fill="#52504A">Q/G split point</text>

          <line x1="280" y1="46" x2="314" y2="46" stroke="#0E0E10" marker-end="url(#arr-sf)" />

          <rect x="318" y="24" width="132" height="44" fill="#EDE8DC" stroke="#A82E08" stroke-width="1.5" />
          <text x="384" y="43" text-anchor="middle" font-weight="600" fill="#A82E08">EVAL MATRIX</text>
          <text x="384" y="59" text-anchor="middle" font-size="9.5" fill="#52504A">[3368,2] vs [3368,768]</text>

          <line x1="450" y1="46" x2="484" y2="46" stroke="#0E0E10" marker-end="url(#arr-sf)" />

          <rect x="488" y="24" width="144" height="44" fill="#EDE8DC" stroke="#A82E08" stroke-width="1.5" />
          <text x="560" y="43" text-anchor="middle" font-weight="600" fill="#A82E08">LOSS</text>
          <text x="560" y="59" text-anchor="middle" font-size="9.5" fill="#52504A">missing ID term</text>

          <!-- Illustrative calm loss curve -->
          <text x="10" y="96" font-size="9.5" fill="#52504A">ILLUSTRATIVE LOSS CURVE (NO ERRORS RAISED)</text>
          <path d="M10,148 L630,148" stroke="#0E0E1032" />
          <path d="M10,104 C95,126 175,134 290,139 C410,143 520,145 628,146" fill="none" stroke="#0E0E10" stroke-width="1.6" />
          <rect x="488" y="96" width="144" height="24" fill="#EDE8DC" stroke="#0E0E10" />
          <text x="560" y="112" text-anchor="middle" font-size="10.5" fill="#A82E08" font-weight="600">Rank-1: 0.3%</text>
        </g>
      </svg>
      <div class="diagram-note">
        <span>STATIC PREVIEW · INTERACTIVE DEBUGGER IN PHASE 4</span>
        <span>0.3% → 92% (MARKET-1501)</span>
      </div>
    </div>
  `;
}

function renderClassroomPreview(): string {
  const cols = 6;
  const rows = 4;
  const states = [
    "#1F8A8A", "#1F8A8A", "#F2C53D", "#1F8A8A", "#2D1B69", "#1F8A8A",
    "#1F8A8A", "#FF4D1F", "#1F8A8A", "#1F8A8A", "#F2C53D", "#1F8A8A",
    "#2D1B69", "#1F8A8A", "#1F8A8A", "#F2C53D", "#1F8A8A", "#1F8A8A",
    "#1F8A8A", "#1F8A8A", "#2D1B69", "#1F8A8A", "#FF4D1F", "#1F8A8A",
  ];
  let seats = "";
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      const x = 68 + c * 86;
      const y = 32 + r * 32;
      const dot = states[idx] ?? "#1F8A8A";
      seats += `<rect x="${x}" y="${y}" width="44" height="18" fill="#EDE8DC" stroke="#0E0E1032" />`;
      seats += `<circle cx="${x + 22}" cy="${y + 9}" r="5.5" fill="${dot}" />`;
    }
  }
  return `
    <div class="diagram-frame">
      <svg viewBox="0 0 640 165" role="img" aria-label="Synthetic top-down classroom seat grid simulation preview with gaze, drowsy, and hand raised dot states">
        <rect x="8" y="8" width="624" height="149" fill="none" stroke="#0E0E10" stroke-dasharray="4 4" />
        <rect x="296" y="10" width="48" height="10" fill="#0E0E10" />
        <text x="320" y="19" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#EDE8DC">CAM</text>
        ${seats}
      </svg>
      <div class="diagram-note">
        <span>SIMULATION · SYNTHETIC SEAT DATA · NO REAL FACES</span>
        <span>SCAN: 10 s · AGGREGATE: 60 s</span>
      </div>
    </div>
  `;
}

function renderAutomationPreview(): string {
  const nodes = PORTFOLIO.automationPhases
    .map((label, i) => {
      const x = 10 + i * 98;
      const isGate = i === 6;
      return `
        <rect x="${x}" y="28" width="84" height="36" fill="${isGate ? "#FF4D1F" : "#EDE8DC"}" stroke="#0E0E10" stroke-width="${isGate ? "1.8" : "1"}" />
        <text x="${x + 42}" y="50" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.2" font-weight="${isGate ? "600" : "400"}" fill="#0E0E10">${esc(label)}</text>
        ${i < 7 ? `<line x1="${x + 84}" y1="46" x2="${x + 98}" y2="46" stroke="#0E0E10" marker-end="url(#arr-auto)" />` : ""}
      `;
    })
    .join("");
  return `
    <div class="diagram-frame">
      <svg viewBox="0 0 796 88" role="img" aria-label="Eight decoupled event-driven phases ending in a human approval gate before dispatch">
        <defs>
          <marker id="arr-auto" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0,0 L8,4 L0,8 z" fill="#0E0E10" />
          </marker>
        </defs>
        ${nodes}
      </svg>
      <div class="diagram-note">
        <span>8 DECOUPLED PHASES · NO AI OUTPUT REACHES A CUSTOMER WITHOUT A PERSON</span>
        <span>GATE: APPROVE / EDIT / SKIP (PHASE 5)</span>
      </div>
    </div>
  `;
}

export function renderPortfolio(): string {
  const gridCols = Array.from({ length: 12 }, () => "<span></span>").join("");

  const heroFacts = PORTFOLIO.heroFacts
    .map(
      (f) => `
      <div class="hero-fact">
        <div class="mono-label">${esc(f.label)}</div>
        <div class="hero-fact-val">${esc(f.value)}</div>
        <div class="hero-fact-sub">${esc(f.sub)}</div>
      </div>`
    )
    .join("");

  const researchCards = PORTFOLIO.research
    .map(
      (item) => `
      <article class="research-entry crop-box col-12">
        <div class="research-top">
          <div>
            <span class="fig-caption"><strong>${esc(item.fig)}</strong> · ${esc(item.period)}</span>
            <h3 class="research-title">${esc(item.institution)}</h3>
          </div>
          <span class="mono-label">Advisor: ${esc(item.advisor)}</span>
        </div>
        <p>${esc(item.summary)}</p>
        <div class="research-metric">
          <span class="metric-big">${esc(item.metricValue)}</span>
          <div>
            <div class="mono-label">${esc(item.metricLabel)}</div>
            <div style="font-size:0.78rem;color:var(--ink-muted)">${esc(item.metricNote)}</div>
          </div>
        </div>
        <ul class="bullet-list">
          ${item.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
        </ul>
        ${
          item.id === "iiit-kottayam"
            ? `<div id="silent-failure-mount" class="interactive-mount">${renderSilentFailurePreview()}</div>`
            : `<div id="classroom-sim-mount" class="interactive-mount">${renderClassroomPreview()}</div>`
        }
      </article>`
    )
    .join("");

  const projectBoxes = PORTFOLIO.projects
    .map((proj, idx) => {
      const boxCode = `DET-${String(idx + 1).padStart(2, "0")}`;
      const featuredClass = proj.featured ? "featured" : "";
      const linkHtml = proj.url
        ? `<a href="${esc(proj.url)}" target="_blank" rel="noopener noreferrer">Source ↗</a>`
        : `<span class="mono-label">No public link</span>`;
      return `
        <article class="project-box crop-box ${featuredClass}" data-project-id="${esc(proj.id)}">
          <div class="project-head">
            <h3 class="project-name">${esc(proj.name)}</h3>
            <span class="det-label">${boxCode}</span>
          </div>
          <p class="project-summary">${esc(proj.summary)}</p>
          ${proj.note ? `<p class="mono-label signal-text">${esc(proj.note)}</p>` : ""}
          <div class="project-tags">
            ${proj.tags.map((t) => `<span class="tag-pill">${esc(t)}</span>`).join("")}
          </div>
          <div class="project-foot">
            <span class="mono-label reid-sim-badge" hidden></span>
            <button type="button" class="reid-query-btn">Query</button>
            ${linkHtml}
          </div>
        </article>`;
    })
    .join("");

  const trainingRows = PORTFOLIO.trainingLog
    .map(
      (role) => `
      <div class="timeline-row">
        <div class="mono-label">${esc(role.period)}</div>
        <div>
          <div class="timeline-role">${esc(role.role)}</div>
          <div class="timeline-org">${esc(role.org)}</div>
          <p class="timeline-summary">${esc(role.summary)}</p>
        </div>
        <div class="timeline-metric">${role.metric ? esc(role.metric) : ""}</div>
      </div>`
    )
    .join("");

  const skillCells = PORTFOLIO.skills
    .map(
      (group) => `
      <div class="skill-cell">
        <h3>${esc(group.category)}</h3>
        <div class="token-wrap">
          ${group.items.map((skill) => `<span class="token">${esc(skill)}</span>`).join("")}
        </div>
      </div>`
    )
    .join("");

  return `
    <div class="grid-backdrop" aria-hidden="true">${gridCols}</div>

    <header class="topbar">
      <div class="sheet topbar-inner">
        <a class="brand-mark" href="#top">
          <span class="brand-square" aria-hidden="true"></span>
          <span>PRECISION / ${esc(PORTFOLIO.monogram)}</span>
        </a>
        <nav class="top-nav" aria-label="Sections">
          <a href="#about">01 About</a>
          <a href="#research">02 Research</a>
          <a href="#projects">03 Projects</a>
          <a href="#work">04 Work</a>
          <a href="#skills">05 Skills</a>
          <a href="#index">06 Index</a>
          <a href="#field">07 Field</a>
          <a href="#contact">08 Contact</a>
        </nav>
      </div>
    </header>

    <main id="main">
      <!-- 01 HERO -->
      <section class="band hero" id="top">
        <div class="sheet">
          <div class="hero-meta-row">
            <span class="fig-caption"><strong>FIG. 01</strong> · <span id="hero-fig-meta">PATCH EMBEDDING / STATIC BASE</span></span>
            <span class="mono-label">${esc(PORTFOLIO.location)}</span>
          </div>

          <div class="hero-name-stage crop-box">
            <h1 class="hero-name">${esc(PORTFOLIO.name)}<span class="dot">.</span></h1>
            <canvas id="patch-hero-canvas" class="patch-hero-canvas" hidden aria-hidden="true"></canvas>
            <button type="button" id="skip-intro-btn" class="skip-intro-btn" hidden>Skip intro</button>
          </div>

          <p class="hero-line">
            I make big models <em class="serif-accent">fit in small places.</em>
          </p>

          <div class="hero-actions">
            <a class="btn btn-signal" href="#contact">Email · ${esc(PORTFOLIO.email)}</a>
            <a class="btn" href="/resume.pdf" target="_blank" rel="noopener noreferrer">Resume PDF ↗</a>
            <a class="btn" href="#research">View research</a>
            <a class="btn" href="#projects">Projects gallery</a>
          </div>

          <div class="hero-facts" aria-label="Key facts">
            ${heroFacts}
          </div>
        </div>
      </section>

      <!-- 02 ABOUT -->
      <section class="band" id="about">
        <div class="sheet">
          <div class="section-head">
            <h2 class="section-title">01 / <em class="serif-accent">About</em></h2>
            <span class="fig-caption"><strong>LOG. 01</strong> · VIT VELLORE</span>
          </div>
          <div class="band-grid">
            <div class="col-7 about-copy">
              <p class="about-lead">${esc(PORTFOLIO.aboutSentences[0])}</p>
              <p>${esc(PORTFOLIO.aboutSentences[1])}</p>
              <p>${esc(PORTFOLIO.aboutSentences[2])}</p>
              <div>
                <div class="mono-label">Research interests</div>
                <ul class="interest-list">
                  ${PORTFOLIO.researchInterests.map((item) => `<li class="chip">${esc(item)}</li>`).join("")}
                </ul>
              </div>
            </div>
            <div class="col-5">
              <dl class="spec-table">
                ${PORTFOLIO.education
                  .map(
                    (ed) => `
                  <div class="spec-row">
                    <dt>${esc(ed.period)}</dt>
                    <dd><strong>${esc(ed.school)}</strong><br />${esc(ed.detail)}</dd>
                  </div>`
                  )
                  .join("")}
                <div class="spec-row">
                  <dt>Languages</dt>
                  <dd>${PORTFOLIO.languages.map((l) => `${esc(l.name)} (${esc(l.level)})`).join(" · ")}</dd>
                </div>
                <div class="spec-row">
                  <dt>Location</dt>
                  <dd>${esc(PORTFOLIO.location)}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <!-- 03 RESEARCH -->
      <section class="band" id="research">
        <div class="sheet">
          <div class="section-head">
            <h2 class="section-title">02 / <em class="serif-accent">Research</em></h2>
            <span class="fig-caption"><strong>FIG. 02–03</strong> · FIELD NOTES</span>
          </div>
          <div class="band-grid research-stack-space">
            ${researchCards}
          </div>
        </div>
      </section>

      <!-- 04 PROJECTS -->
      <section class="band" id="projects">
        <div class="sheet">
          <div class="section-head">
            <h2 class="section-title">03 / Projects <em class="serif-accent">gallery</em></h2>
            <span class="fig-caption"><strong>FIG. 04</strong> · ${PORTFOLIO.projects.length} ENTRIES</span>
          </div>
          <div class="reid-status-bar" id="reid-status-bar">
            <span class="mono-label" id="reid-status-text">Click any project box to make it the query and re-rank by tag similarity.</span>
            <button type="button" class="btn reid-reset-btn" id="reid-reset-btn" hidden>Reset gallery</button>
          </div>
          <div class="project-grid" id="project-grid">
            ${projectBoxes}
          </div>
        </div>
      </section>

      <!-- 05 INDUSTRY WORK & TRAINING LOG -->
      <section class="band" id="work">
        <div class="sheet">
          <div class="section-head">
            <h2 class="section-title">04 / Industry <em class="serif-accent">log</em></h2>
            <span class="fig-caption"><strong>FIG. 05</strong> · AUTOMATION &amp; ROLES</span>
          </div>

          <article class="research-entry crop-box">
            <div class="research-top">
              <div>
                <span class="fig-caption"><strong>${esc(PORTFOLIO.featuredIndustry.period)}</strong> · FEATURED</span>
                <h3 class="research-title">${esc(PORTFOLIO.featuredIndustry.role)}</h3>
              </div>
              <span class="mono-label">${esc(PORTFOLIO.featuredIndustry.org)}</span>
            </div>
            <p>${esc(PORTFOLIO.featuredIndustry.summary)}</p>
            <div id="approval-gate-mount" class="interactive-mount">${renderAutomationPreview()}</div>
          </article>

          <div style="margin-top:clamp(1.75rem,3vw,2.5rem)">
            <div class="mono-label" style="margin-bottom:0.65rem">Training log — earlier &amp; concurrent roles</div>
            <div class="timeline">
              ${trainingRows}
            </div>
          </div>
        </div>
      </section>

      <!-- 06 SKILLS TOKEN MATRIX -->
      <section class="band" id="skills">
        <div class="sheet">
          <div class="section-head">
            <h2 class="section-title">05 / Skill <em class="serif-accent">tokens</em></h2>
            <span class="fig-caption"><strong>FIG. 06</strong> · MATRIX</span>
          </div>
          <div class="skill-match-panel" id="skill-match-panel" role="status" aria-live="polite">
            <span class="mono-label">Hover, focus, or tap any skill token to highlight where I used it.</span>
          </div>
          <div class="skill-matrix" id="skill-matrix">
            ${skillCells}
          </div>
        </div>
      </section>

      <!-- 07 PUBLICATIONS, AWARDS, CERTS, LEADERSHIP -->
      <section class="band" id="index">
        <div class="sheet">
          <div class="section-head">
            <h2 class="section-title">06 / <em class="serif-accent">Index</em></h2>
            <span class="fig-caption"><strong>FIG. 07</strong> · RECORD</span>
          </div>
          <div class="band-grid">
            <div class="col-6 index-block">
              <h3>Publications</h3>
              ${PORTFOLIO.publications
                .map(
                  (pub) => `
                <article class="pub-item">
                  <div class="mono-label">${esc(pub.citation)}</div>
                  <div class="pub-title">${esc(pub.title)}</div>
                  <div class="mono-label signal-text">${esc(pub.status)}</div>
                </article>`
                )
                .join("")}
            </div>
            <div class="col-6 index-block">
              <h3>Awards &amp; competitions</h3>
              <ul class="plain-list">
                ${PORTFOLIO.awards.map((a) => `<li>${esc(a)}</li>`).join("")}
              </ul>
            </div>
            <div class="col-6 index-block">
              <h3>Certifications</h3>
              <ul class="plain-list">
                ${PORTFOLIO.certifications.map((c) => `<li>${esc(c)}</li>`).join("")}
              </ul>
            </div>
            <div class="col-6 index-block">
              <h3>Leadership</h3>
              <ul class="plain-list">
                ${PORTFOLIO.leadership.map((l) => `<li>${esc(l)}</li>`).join("")}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- 08 FIELD RECOGNITION, PRESS & YAAZHI -->
      <section class="band" id="field">
        <div class="sheet">
          <div class="section-head">
            <h2 class="section-title">07 / Field <em class="serif-accent">press</em></h2>
            <span class="fig-caption"><strong>FIG. 08</strong> · ONEZ QUIZ &amp; RECOGNITION</span>
          </div>

          <div class="onez-intro crop-box">
            <img
              src="${esc(PORTFOLIO.onezShowcase.mascotSrc)}"
              alt="${esc(PORTFOLIO.onezShowcase.mascotName)} mascot for OneZ Quiz"
              class="yaazhi-mascot"
              width="120"
              height="120"
              loading="lazy"
            />
            <div class="onez-intro-body">
              <div class="mono-label">${esc(PORTFOLIO.onezShowcase.title)} · Mascot: <strong>${esc(PORTFOLIO.onezShowcase.mascotName)}</strong></div>
              <p>${esc(PORTFOLIO.onezShowcase.summary)}</p>
              <div class="onez-stats">
                ${PORTFOLIO.onezShowcase.stats
                  .map((st) => `<span><small>${esc(st.label)}</small> <strong>${esc(st.value)}</strong></span>`)
                  .join("")}
              </div>
            </div>
          </div>

          <div class="field-grid">
            ${PORTFOLIO.fieldRecognition
              .map(
                (item) => `
              <figure class="field-card crop-box ${item.featured ? "is-featured" : ""}">
                <button
                  type="button"
                  class="field-zoom-btn ${item.contain ? "is-contain" : ""}"
                  data-field-zoom
                  data-src="${esc(item.src)}"
                  data-alt="${esc(item.alt)}"
                  data-title="${esc(item.title)}"
                  data-caption="${esc(item.caption)}"
                  aria-label="Inspect ${esc(item.title)} full size"
                >
                  <img src="${esc(item.src)}" alt="${esc(item.alt)}" loading="lazy" />
                  <span class="field-zoom-tag">ZOOM ↗</span>
                </button>
                <figcaption class="field-cap">
                  <div class="field-cap-top">
                    <span class="mono-label"><strong>${esc(item.fig)}</strong> · ${esc(item.category)}</span>
                  </div>
                  <h3>${esc(item.title)}</h3>
                  <p>${esc(item.caption)}</p>
                </figcaption>
              </figure>`
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- 09 CONTACT -->
      <section class="band" id="contact">
        <div class="sheet">
          <div class="section-head">
            <h2 class="section-title">08 / <em class="serif-accent">Contact</em></h2>
            <span class="fig-caption"><strong>FIG. 09</strong> · DIRECT</span>
          </div>
          <a class="contact-email" href="mailto:${esc(PORTFOLIO.email)}">${esc(PORTFOLIO.email)}</a>
          <div class="contact-row">
            <button type="button" class="btn btn-signal" id="copy-email-btn">Copy email</button>
            <span class="copy-status" id="copy-email-status" role="status" aria-live="polite"></span>
          </div>
          <ul class="contact-links" aria-label="External profiles">
            <li><a href="/resume.pdf" target="_blank" rel="noopener noreferrer">Resume — 1-page PDF (no phone) ↗</a></li>
            ${PORTFOLIO.links
              .map(
                (l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} — ${esc(l.display)} ↗</a></li>`
              )
              .join("")}
          </ul>
        </div>
      </section>
    </main>

    <footer class="sheet site-footer">
      <span>${esc(PORTFOLIO.name)} · PRECISION</span>
      <span>VIT Vellore · ${esc(PORTFOLIO.location)}</span>
    </footer>

    <dialog class="field-lightbox" id="field-lightbox" aria-labelledby="fl-title">
      <div class="fl-inner">
        <div class="fl-head">
          <strong id="fl-title"></strong>
          <button type="button" class="btn" id="fl-close">Close ×</button>
        </div>
        <div class="fl-img-wrap">
          <img id="fl-img" src="" alt="" />
        </div>
        <p id="fl-caption" class="mono-label"></p>
      </div>
    </dialog>

    <aside class="precision-dial" id="precision-dial" aria-label="Quantization precision control">
      <span class="dial-label" aria-hidden="true">PRECISION</span>
      <div class="dial-group" role="radiogroup" aria-label="Select visual precision">
        <button type="button" class="dial-btn" role="radio" aria-checked="true" data-level="fp32">FP32</button>
        <button type="button" class="dial-btn" role="radio" aria-checked="false" data-level="fp16" tabindex="-1">FP16</button>
        <button type="button" class="dial-btn" role="radio" aria-checked="false" data-level="int8" tabindex="-1">INT8</button>
        <button type="button" class="dial-btn" role="radio" aria-checked="false" data-level="int4" tabindex="-1">INT4</button>
      </div>
      <span class="sr-only" id="precision-live" role="status" aria-live="polite"></span>
    </aside>
  `;
}
