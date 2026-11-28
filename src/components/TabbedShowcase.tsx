import React, { useEffect, useState } from "react";
import {
  FolderGit2,
  FlaskConical,
  GraduationCap,
  Code2,
  ExternalLink,
  Star,
  Award,
  BookOpen,
  FileText,
  X,
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import {
  PROJECTS,
  HOBBY_PROJECTS,
  PUBLICATIONS,
  COURSEWORK,
  EDUCATION,
  SECONDARY_CREDENTIALS,
  type CourseItem,
} from "../data/portfolioData";
import leetcodeData from "../data/leetcode.json";

export type TabKey = "projects" | "research" | "coursework" | "leetcode";

interface GitHubRepoInfo {
  name: string;
  language: string | null;
  stargazers_count: number;
  description: string | null;
}

interface LiveLeetCodeState {
  username: string;
  profileUrl: string;
  stats: { total: number; easy: number; medium: number; hard: number };
  badges?: { displayName: string; creationDate: string }[];
  recentSubmissions?: { title: string; slug: string; url: string; timestamp: string }[];
}

interface TabbedShowcaseProps {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
}

export const TabbedShowcase: React.FC<TabbedShowcaseProps> = ({ activeTab, onTabChange }) => {
  const [repoMap, setRepoMap] = useState<Record<string, GitHubRepoInfo>>({});
  const [activeDoc, setActiveDoc] = useState<{ title: string; url: string } | null>(null);
  const [liveLeetCode, setLiveLeetCode] = useState<LiveLeetCodeState>(leetcodeData);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/leetcode")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: LiveLeetCodeState | null) => {
        if (!cancelled && data && typeof data.stats?.total === "number") {
          setLiveLeetCode((prev) => ({ ...prev, ...data }));
        }
      })
      .catch(() => {
        // Static fallback src/data/leetcode.json remains active locally/offline
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("https://api.github.com/users/SAIMON-AHMED/repos?per_page=100")
      .then((res) => (res.ok ? res.json() : []))
      .then((repos: GitHubRepoInfo[]) => {
        if (cancelled || !Array.isArray(repos)) return;
        const map: Record<string, GitHubRepoInfo> = {};
        for (const r of repos) {
          map[r.name] = r;
        }
        setRepoMap(map);
      })
      .catch(() => {
        // Static fallback data remains active offline
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const courseGroups: CourseItem["category"][] = [
    "Graduate CS",
    "Mathematics & Quantitative",
    "Undergraduate CS & Tech",
  ];

  return (
    <section className="section" id="showcase">
      <div className="container">
        <div className="section-header">
          <h2>Technical &amp; Academic Showcase</h2>
          <p>
            Explore production engineering systems, peer-reviewed mathematical cryptography,
            curated transcript highlights, and algorithmic problem solving.
          </p>
        </div>

        <div className="tabs-bar" role="tablist" aria-label="Portfolio Showcase Tabs">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "projects"}
            className={`tab-btn ${activeTab === "projects" ? "active" : ""}`}
            onClick={() => onTabChange("projects")}
          >
            <FolderGit2 size={16} />
            Featured Engineering &amp; AI Projects
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "research"}
            className={`tab-btn ${activeTab === "research" ? "active" : ""}`}
            onClick={() => onTabChange("research")}
          >
            <FlaskConical size={16} />
            Academic Research &amp; Publications
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "coursework"}
            className={`tab-btn ${activeTab === "coursework" ? "active" : ""}`}
            onClick={() => onTabChange("coursework")}
          >
            <GraduationCap size={16} />
            Coursework &amp; Honors
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "leetcode"}
            className={`tab-btn ${activeTab === "leetcode" ? "active" : ""}`}
            onClick={() => onTabChange("leetcode")}
          >
            <Code2 size={16} />
            LeetCode &amp; Algorithms
          </button>
        </div>

        {activeTab === "projects" && (
          <div role="tabpanel">
            <div className="cards-grid">
              {PROJECTS.map((project) => {
                const liveRepo = project.repoName ? repoMap[project.repoName] : undefined;
                const language = liveRepo?.language || project.fallbackLanguage;
                const stars = liveRepo?.stargazers_count ?? project.fallbackStars;

                return (
                  <article key={project.id} className="card">
                    <div className="card-top">
                      <div>
                        <h3>{project.title}</h3>
                        <div className="card-tagline">{project.tagline}</div>
                      </div>
                      {project.badge && (
                        <span className={`badge badge-${project.badge.variant}`}>
                          {project.badge.label}
                        </span>
                      )}
                    </div>

                    <p className="card-desc">{project.description}</p>

                    <ul className="bullet-list">
                      {project.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <div className="tech-tags">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="card-footer">
                      <span>
                        {language}
                        {stars > 0 && (
                          <>
                            {" "}
                            • <Star size={12} style={{ verticalAlign: "-1px" }} /> {stars}
                          </>
                        )}
                      </span>
                      <div className="card-links">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="card-link"
                          >
                            <ExternalLink size={14} /> Live App
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="card-link"
                          >
                            <GithubIcon size={14} /> Source
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div style={{ marginTop: "1.75rem" }}>
              <h3
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: "1.05rem",
                  marginBottom: "0.75rem",
                  color: "var(--text-soft)",
                }}
              >
                Side &amp; Hobby Projects
              </h3>
              <div className="cards-grid">
                {HOBBY_PROJECTS.map((hobby) => (
                  <article key={hobby.title} className="card">
                    <div className="card-top">
                      <h3>{hobby.title}</h3>
                      <span className="badge badge-featured">{hobby.badge}</span>
                    </div>
                    <p className="card-desc">{hobby.description}</p>
                    <div className="card-footer">
                      <span>AI-Assisted Side Project</span>
                      {hobby.url && (
                        <a
                          href={hobby.url}
                          target="_blank"
                          rel="noreferrer"
                          className="card-link"
                        >
                          <ExternalLink size={14} /> Visit Site
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "research" && (
          <div className="cards-grid" role="tabpanel">
            {PUBLICATIONS.map((pub) => (
              <article key={pub.id} className="card">
                <div className="card-top">
                  <div>
                    <h3>{pub.title}</h3>
                    <div className="card-tagline">{pub.venue}</div>
                  </div>
                  <span className="badge badge-research">{pub.type}</span>
                </div>

                <p className="card-desc">{pub.abstract}</p>

                <div className="tech-tags">
                  {pub.tags.map((tag) => (
                    <span key={tag} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="card-footer">
                  <span>Published {pub.year}</span>
                  <div className="card-links">
                    {pub.links.map((l) => (
                      <a
                        key={l.label}
                        href={l.url}
                        target="_blank"
                        rel="noreferrer"
                        className="card-link"
                      >
                        <BookOpen size={14} /> {l.label}
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {activeTab === "coursework" && (
          <div role="tabpanel">
            <div className="cards-grid" style={{ marginBottom: "2rem" }}>
              {EDUCATION.map((edu) => (
                <article key={edu.degree} className="card">
                  <div className="card-top">
                    <div>
                      <h3>{edu.degree}</h3>
                      <div className="card-tagline">
                        {edu.institution} • {edu.location}
                      </div>
                    </div>
                    <span className="badge badge-featured">{edu.period}</span>
                  </div>
                  <p className="card-desc">{edu.details}</p>
                  <div className="tech-tags">
                    {edu.honors.map((h) => (
                      <span key={h} className="tech-tag">
                        <Award size={11} style={{ marginRight: "4px", verticalAlign: "-1px" }} />
                        {h}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            {courseGroups.map((group) => {
              const items = COURSEWORK.filter((c) => c.category === group);
              return (
                <div key={group} className="course-group">
                  <h3>{group}</h3>
                  <div className="course-grid">
                    {items.map((c) => (
                      <div key={`${c.code}-${c.title}`} className="course-pill">
                        <div>
                          <span className="course-code">{c.code}</span>
                          <span className="course-title">{c.title}</span>
                        </div>
                        <span
                          className={`grade-badge ${
                            c.grade === "Completed" ? "completed" : ""
                          }`}
                        >
                          {c.grade}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            <div className="course-group" style={{ marginTop: "2rem" }}>
              <h3>Secondary Education Credentials (10th SSC &amp; 12th HSC)</h3>
              <div className="cards-grid">
                {SECONDARY_CREDENTIALS.map((sec) => (
                  <article key={sec.level} className="card">
                    <div className="card-top">
                      <div>
                        <h3>{sec.level}</h3>
                        <div className="card-tagline">
                          {sec.institution} • {sec.year}
                        </div>
                      </div>
                      <span className="badge badge-live">{sec.gpa}</span>
                    </div>
                    <p className="card-desc">
                      {sec.board} — Group: {sec.group}
                    </p>
                    <div className="card-footer">
                      <span>Official Documents</span>
                      <div className="card-links">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveDoc({
                              title: `${sec.level} — Certificate`,
                              url: sec.certificatePdf,
                            })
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
                          <FileText size={14} /> Certificate
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveDoc({
                              title: `${sec.level} — Transcript`,
                              url: sec.transcriptPdf,
                            })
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
                          <FileText size={14} /> Transcript
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "leetcode" && (
          <div role="tabpanel">
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.75rem",
                marginBottom: "1rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
                {(liveLeetCode.badges || [
                  { displayName: "50 Days Badge 2026", creationDate: "" },
                  { displayName: "50 Days Badge 2025", creationDate: "" },
                ]).map((b) => (
                  <span key={b.displayName} className="badge badge-live">
                    {b.displayName}
                  </span>
                ))}
                <span className="badge badge-featured">Handle: {liveLeetCode.username}</span>
              </div>
              <a
                href={liveLeetCode.profileUrl}
                target="_blank"
                rel="noreferrer"
                className="card-link"
              >
                <ExternalLink size={14} /> View LeetCode Profile ({liveLeetCode.username})
              </a>
            </div>

            <div className="lc-summary">
              <div className="lc-stat-box">
                <span className="num">{liveLeetCode.stats.total}</span>
                <span className="lbl">Total Solved</span>
              </div>
              <div className="lc-stat-box">
                <span className="num diff-easy">{liveLeetCode.stats.easy}</span>
                <span className="lbl">Easy</span>
              </div>
              <div className="lc-stat-box">
                <span className="num diff-medium">{liveLeetCode.stats.medium}</span>
                <span className="lbl">Medium</span>
              </div>
              <div className="lc-stat-box">
                <span className="num diff-hard">{liveLeetCode.stats.hard}</span>
                <span className="lbl">Hard</span>
              </div>
            </div>

            {Array.isArray(liveLeetCode.recentSubmissions) &&
              liveLeetCode.recentSubmissions.length > 0 && (
                <div style={{ marginBottom: "1.75rem" }}>
                  <h3
                    style={{
                      fontFamily: "Plus Jakarta Sans, sans-serif",
                      fontSize: "1.05rem",
                      marginBottom: "0.75rem",
                    }}
                  >
                    Recent Accepted Submissions
                  </h3>
                  <div className="course-grid">
                    {liveLeetCode.recentSubmissions.slice(0, 12).map((sub) => (
                      <a
                        key={`${sub.slug}-${sub.timestamp}`}
                        href={sub.url}
                        target="_blank"
                        rel="noreferrer"
                        className="course-pill"
                      >
                        <div>
                          <span className="course-title">{sub.title}</span>
                          <span className="course-code">
                            {new Date(Number(sub.timestamp) * 1000).toLocaleDateString()}
                          </span>
                        </div>
                        <span className="grade-badge">AC</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

            <h3
              style={{
                fontFamily: "Plus Jakarta Sans, sans-serif",
                fontSize: "1.05rem",
                marginBottom: "0.75rem",
              }}
            >
              Featured Algorithmic Solutions
            </h3>
            <div className="cards-grid">
              {leetcodeData.featuredProblems.map((prob) => (
                <article key={prob.slug} className="card">
                  <div className="card-top">
                    <div>
                      <h3>{prob.title}</h3>
                      <div className="card-tagline">{prob.language}</div>
                    </div>
                    <span
                      className={`badge ${
                        prob.difficulty === "Hard"
                          ? "badge-research"
                          : prob.difficulty === "Medium"
                          ? "badge-featured"
                          : "badge-live"
                      }`}
                    >
                      {prob.difficulty}
                    </span>
                  </div>
                  <p className="card-desc">{prob.notes}</p>
                  <div className="tech-tags">
                    {prob.topics.map((t) => (
                      <span key={t} className="tech-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="card-footer">
                    <span>LeetCode Problem</span>
                    <a
                      href={`https://leetcode.com/problems/${prob.slug}/`}
                      target="_blank"
                      rel="noreferrer"
                      className="card-link"
                    >
                      <ExternalLink size={14} /> Solve on LeetCode
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      {activeDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeDoc.title}
          onClick={() => setActiveDoc(null)}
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
                {activeDoc.title}
              </strong>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <a
                  href={activeDoc.url}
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
                  aria-label="Close document preview"
                  onClick={() => setActiveDoc(null)}
                >
                  <X size={17} />
                </button>
              </div>
            </div>
            <iframe
              src={activeDoc.url}
              title={activeDoc.title}
              style={{ flex: 1, width: "100%", border: "none", background: "#ffffff" }}
            />
          </div>
        </div>
      )}
    </section>
  );
};
