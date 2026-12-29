import "./styles/layers.css";
import "./styles/layout.css";
import "./styles/components.css";
import "./styles/precision.css";

import { PORTFOLIO } from "./data.ts";
import { renderPortfolio } from "./render/sections.ts";
import { mountCopyEmail } from "./modules/contact.ts";
import { mountPrecisionDial } from "./modules/precision-dial.ts";

const app = document.getElementById("app");
if (app) {
  app.innerHTML = renderPortfolio();
  mountPrecisionDial();
  mountCopyEmail(PORTFOLIO.email);

  // Lazy-load the Canvas 2D patch hero after initial paint so static HTML renders instantly
  requestAnimationFrame(() => {
    void import("./modules/patch-hero.ts").then(({ mountPatchHero }) => {
      mountPatchHero(`${PORTFOLIO.name}.`);
    });
  });
}
