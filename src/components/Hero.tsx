import React from "react";
import {
  FileDown,
  FlaskConical,
  FolderGit2,
  MapPin,
  ShieldCheck,
  Code2,
  GraduationCap,
  BookOpen,
  ExternalLink,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { PROFILE } from "../data/portfolioData";
import { SfcCrest } from "./SfcCrest";

interface HeroProps {
  onSelectTab: (tab: "projects" | "research" | "coursework" | "leetcode") => void;
}

export const Hero: React.FC<HeroProps> = ({ onSelectTab }) => {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div>
          <div className="sfc-pill">
            <SfcCrest size={22} />
            <span>St. Francis College • Brooklyn, NY</span>
          </div>

          <h1>{PROFILE.name}</h1>
          <p className="hero-subtitle">{PROFILE.headline}</p>
          <p className="hero-pitch">{PROFILE.pitch}</p>

          <div className="meta-badges">
            <span className="meta-badge cpt">
              <ShieldCheck size={15} />
              {PROFILE.workAuth}
            </span>
            <span className="meta-badge">
              <MapPin size={15} />
              {PROFILE.location} • {PROFILE.relocation}
            </span>
          </div>

          <div className="hero-ctas">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <FileDown size={17} />
              Download Resume (PDF)
            </a>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onSelectTab("research")}
            >
              <FlaskConical size={17} />
              View Research
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onSelectTab("projects")}
            >
              <FolderGit2 size={17} />
              Explore Projects
            </button>
          </div>

          <div className="social-row">
            <a href={`mailto:${PROFILE.collegeEmail}`} className="social-chip">
              {PROFILE.collegeEmail}
            </a>
            <a href={`mailto:${PROFILE.email}`} className="social-chip">
              {PROFILE.email}
            </a>
            <a href={PROFILE.links.github} target="_blank" rel="noreferrer" className="social-chip">
              <GithubIcon size={15} /> GitHub
            </a>
            <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer" className="social-chip">
              <LinkedinIcon size={15} /> LinkedIn
            </a>
            <a href={PROFILE.links.leetcode} target="_blank" rel="noreferrer" className="social-chip">
              <Code2 size={15} /> LeetCode
            </a>
            <a href={PROFILE.links.scholar} target="_blank" rel="noreferrer" className="social-chip">
              <GraduationCap size={15} /> Google Scholar
            </a>
            <a href={PROFILE.links.orcid} target="_blank" rel="noreferrer" className="social-chip">
              <BookOpen size={15} /> ORCID
            </a>
            <a href={PROFILE.links.medium} target="_blank" rel="noreferrer" className="social-chip">
              <ExternalLink size={15} /> Medium
            </a>
            <a href={PROFILE.links.startup} target="_blank" rel="noreferrer" className="social-chip">
              <ExternalLink size={15} /> askesisprep.com
            </a>
          </div>
        </div>

        <aside className="hero-card">
          <div className="profile-img-wrap">
            <img src={PROFILE.photo} alt="Saimon Ahmed portrait" />
          </div>
          <h3 style={{ margin: "0 0 0.25rem", fontFamily: "Plus Jakarta Sans, sans-serif" }}>
            Saimon Ahmed
          </h3>
          <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--text-muted)" }}>
            M.S. CS Candidate (Aug 2027) • B.S. Math (Magna Cum Laude)
          </p>

          <div className="hero-stats">
            <div className="stat-mini">
              <strong>Magna Cum Laude</strong>
              <span>4x Dean&apos;s List • PME Pres.</span>
            </div>
            <div className="stat-mini">
              <strong>AUCMCS &amp; PME</strong>
              <span>Published Researcher</span>
            </div>
            <div className="stat-mini">
              <strong>Math Club &amp; PME</strong>
              <span>Chapter President</span>
            </div>
            <div className="stat-mini">
              <strong>Union College</strong>
              <span>RSA Talk w/ S. Diallo</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};
