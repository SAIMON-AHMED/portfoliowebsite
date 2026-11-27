import React, { useState } from "react";
import { Briefcase, Award, Cpu, ExternalLink, FileText, X } from "lucide-react";
import { EXPERIENCE, SKILL_CATEGORIES, CERTIFICATIONS } from "../data/portfolioData";

export const ExperienceAndSkills: React.FC = () => {
  const [activePdf, setActivePdf] = useState<{ name: string; pdfUrl: string } | null>(null);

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
                        <button
                          type="button"
                          onClick={() =>
                            setActivePdf({ name: cert.name, pdfUrl: cert.pdfUrl! })
                          }
                          className="card-link"
                          style={{
                            background: "none",
                            border: "none",
                            padding: 0,
                            cursor: "pointer",
                            font: "inherit",
                            fontWeight: 600,
                            whiteSpace: "nowrap",
                          }}
                        >
                          <FileText size={14} /> View Here
                        </button>
                      )}
                      {cert.pdfUrl && (
                        <a
                          href={cert.pdfUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="card-link"
                        >
                          <ExternalLink size={14} /> PDF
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

      {activePdf && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePdf.name}
          onClick={() => setActivePdf(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "rgba(5, 8, 16, 0.82)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1.25rem",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(920px, 100%)",
              height: "min(85vh, 760px)",
              background: "var(--bg-elevated)",
              border: "1px solid var(--border-strong)",
              borderRadius: "16px",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              boxShadow: "0 25px 60px rgba(0, 0, 0, 0.65)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0.85rem 1.15rem",
                borderBottom: "1px solid var(--border)",
              }}
            >
              <strong style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>
                {activePdf.name}
              </strong>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <a
                  href={activePdf.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="card-link"
                  style={{ fontSize: "0.85rem" }}
                >
                  <ExternalLink size={14} /> Open in New Tab
                </a>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Close certificate preview"
                  onClick={() => setActivePdf(null)}
                >
                  <X size={17} />
                </button>
              </div>
            </div>
            <iframe
              src={activePdf.pdfUrl}
              title={activePdf.name}
              style={{ flex: 1, width: "100%", border: "none", background: "#ffffff" }}
            />
          </div>
        </div>
      )}
    </>
  );
};
