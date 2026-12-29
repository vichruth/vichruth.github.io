import { Award, GraduationCap, ScrollText } from "lucide-react";
import { awards, educations, publications } from "../data";

export default function Virudhugal() {
  return (
    <section id="virudhugal" className="section-block">
      <div className="container">
        <div className="section-header reveal">
          <span className="tamil-subtitle">விருதுகள்</span>
          <h2 className="section-title">Virudhugal &amp; Research</h2>
          <p className="section-meta">05 // Publications, Education &amp; Honors</p>
        </div>

        <h3 className="sub-heading reveal">
          <ScrollText size={18} aria-hidden="true" />
          Research Publications
        </h3>
        <div className="virudhugal-pubs">
          {publications.map((pub) => (
            <article className="plinth plinth-corners pub-card reveal" key={pub.id}>
              <span className="pub-status">{pub.status}</span>
              <h4 className="pub-title">&ldquo;{pub.title}&rdquo;</h4>
              <p className="pub-meta">
                {pub.authors} &bull; {pub.venue} ({pub.year})
              </p>
              <p className="pub-desc">{pub.description}</p>
            </article>
          ))}
        </div>

        <div className="virudhugal-grid">
          <div className="reveal">
            <h3 className="sub-heading">
              <GraduationCap size={18} aria-hidden="true" />
              Education
            </h3>
            <div className="stack-list">
              {educations.map((edu) => (
                <article className="plinth plinth-corners edu-card" key={edu.id}>
                  <div className="edu-header">
                    <div>
                      <h4 className="edu-inst">{edu.institution}</h4>
                      <p className="edu-degree">{edu.degree}</p>
                    </div>
                    {edu.grade && (
                      <div className="edu-grade-box">
                        <span>{edu.gradeLabel ?? "Grade"}</span>
                        <strong>{edu.grade}</strong>
                      </div>
                    )}
                  </div>
                  <p className="edu-meta">
                    {edu.period} &bull; {edu.location}
                  </p>
                  <ul className="detail-list">
                    {edu.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <div className="reveal">
            <h3 className="sub-heading">
              <Award size={18} aria-hidden="true" />
              Honors &amp; Competitions
            </h3>
            <div className="stack-list">
              {awards.map((awr) => (
                <article className="plinth plinth-corners award-card" key={awr.id}>
                  <div className="award-top">
                    <span className="award-date">{awr.date}</span>
                    {awr.badge && <span className="award-badge">{awr.badge}</span>}
                  </div>
                  <h4 className="award-title">{awr.title}</h4>
                  <p className="award-sub">{awr.sub}</p>
                  <p className="award-desc">{awr.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
