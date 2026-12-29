import type { RefObject } from "react";
import { skillDomains } from "../data";
import { DarasuramWheel } from "./TempleMotifs";

interface DarasuramSkillsProps {
  wheelRef: RefObject<SVGSVGElement | null>;
}

export default function DarasuramSkills({ wheelRef }: DarasuramSkillsProps) {
  return (
    <section id="kalaigal" className="section-block">
      <div className="container">
        <div className="section-header reveal">
          <span className="tamil-subtitle">கலைகள்</span>
          <h2 className="section-title">Darasuram Ratha Wheel</h2>
          <p className="section-meta">04 // Technical Craft &amp; Engineering Stack</p>
        </div>

        <div className="kalaigal-layout">
          <div className="wheel-stage reveal">
            <DarasuramWheel svgRef={wheelRef} className="darasuram-wheel" />
            <p className="wheel-caption">Airavatesvara Stone Wheel &bull; Scroll-Driven Rotation</p>
          </div>

          <div className="domains-stack">
            {skillDomains.map((domain) => (
              <div className="plinth plinth-corners domain-slab reveal" key={domain.id}>
                <h3 className="domain-title">
                  {domain.title} <span>{domain.index}</span>
                </h3>
                <div className="domain-tags">
                  {domain.tags.map((tag) => (
                    <span className="domain-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
