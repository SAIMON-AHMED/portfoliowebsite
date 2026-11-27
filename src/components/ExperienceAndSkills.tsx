import React from "react";
import { Briefcase, Award, Cpu, ExternalLink, FileText } from "lucide-react";
import { EXPERIENCE, SKILL_CATEGORIES, CERTIFICATIONS } from "../data/portfolioData";

export const ExperienceAndSkills: React.FC = () => {
  return (
    <>
      <section className="section" id="experience">
        <div className="container">
          <div className="section-header">
            <h2>Leadership &amp; Academic Presentations</h2>
            <p>Mathematics honor society leadership, club presidency, and invited cryptography talks.</p>
          </div>

          <div className="timeline">
            {EXPERIENCE.map((exp) => (
              <article key={exp.role} className="card">
                <div className="card-top">
                  <div>
                    <h3>{exp.role}</h3>
                    <div className="card-tagline">
                      <Briefcase size={13} style={{ marginRight: "6px", verticalAlign: "-2px" }} />
                      {exp.organization} • {exp.location}
                    </div>
                  </div>
                  <span className="badge badge-featured">{exp.period}</span>
                </div>

                <ul className="bullet-list">
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>

                <div className="card-footer" style={{ borderTop: "none", paddingTop: 0 }}>
                  <div className="tech-tags">
                    {exp.tags.map((t) => (
                      <span key={t} className="tech-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  {exp.url && (
                    <a href={exp.url} target="_blank" rel="noreferrer" className="card-link">
                      <ExternalLink size={14} /> Visit
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="skills">
        <div className="container">
          <div className="section-header">
            <h2>Skills, Tech Stack &amp; Certifications</h2>
            <p>Core languages, frameworks, scientific computing libraries, and verified credentials.</p>
          </div>

          <div className="cards-grid" style={{ marginBottom: "1.5rem" }}>
            {SKILL_CATEGORIES.map((cat) => (
              <article key={cat.title} className="card">
                <div className="card-top">
                  <h3>{cat.title}</h3>
                  <Cpu size={18} style={{ color: "var(--accent)" }} />
                </div>
                <div className="tech-tags">
                  {cat.items.map((item) => (
                    <span key={item} className="tech-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="cards-grid">
            {CERTIFICATIONS.map((cert) => (
              <article key={cert.name} className="card">
                <div className="card-top">
                  <div>
                    <h3>{cert.name}</h3>
                    <div className="card-tagline">
                      {cert.issuer}
                      {cert.date ? ` • ${cert.date}` : ""}
                    </div>
                  </div>
                  <Award size={18} style={{ color: "var(--emerald)" }} />
                </div>
                <p className="card-desc">{cert.detail}</p>
                {(cert.pdfUrl || cert.url) && (
                  <div className="card-footer">
                    <span>Verified Credential</span>
                    <div className="card-links">
                      {cert.pdfUrl && (
                        <a
                          href={cert.pdfUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="card-link"
                        >
                          <FileText size={14} /> PDF
                        </a>
                      )}
                      {cert.url && (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noreferrer"
                          className="card-link"
                        >
                          <ExternalLink size={14} /> Verify
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
