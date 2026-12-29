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

  // Lazy-load interactive modules so initial static HTML paints immediately
  requestAnimationFrame(() => {
    void import("./modules/patch-hero.ts").then(({ mountPatchHero }) => {
      mountPatchHero(`${PORTFOLIO.name}.`);
    });

    const sfMount = document.getElementById("silent-failure-mount");
    if (sfMount) {
      void import("./modules/silent-failure.ts").then(({ mountSilentFailure }) => {
        mountSilentFailure(sfMount);
      });
    }

    const clsMount = document.getElementById("classroom-sim-mount");
    if (clsMount) {
      void import("./modules/classroom-sim.ts").then(({ mountClassroomSim }) => {
        mountClassroomSim(clsMount);
      });
    }

    void import("./modules/project-reid.ts").then(({ mountProjectReid }) => {
      mountProjectReid();
    });

    const agMount = document.getElementById("approval-gate-mount");
    if (agMount) {
      void import("./modules/approval-gate.ts").then(({ mountApprovalGate }) => {
        mountApprovalGate(agMount);
      });
    }

    void import("./modules/skill-matrix.ts").then(({ mountSkillMatrix }) => {
      mountSkillMatrix();
    });

    void import("./modules/field-lightbox.ts").then(({ mountFieldLightbox }) => {
      mountFieldLightbox();
    });
  });
}
