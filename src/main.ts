import "./styles/layers.css";
import "./styles/layout.css";
import "./styles/components.css";
import "./styles/precision.css";

import { PORTFOLIO } from "./data.ts";
import { renderPortfolio } from "./render/sections.ts";
import { mountCopyEmail } from "./modules/contact.ts";

const app = document.getElementById("app");
if (app) {
  app.innerHTML = renderPortfolio();
  mountCopyEmail(PORTFOLIO.email);
}
