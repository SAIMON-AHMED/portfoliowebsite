import React, { useEffect, useState } from "react";
import { Sun, Moon, Mail, FileDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./components/BrandIcons";
import { Hero } from "./components/Hero";
import { TabbedShowcase, type TabKey } from "./components/TabbedShowcase";
import { ExperienceAndSkills } from "./components/ExperienceAndSkills";
import { SfcCrest } from "./components/SfcCrest";
import { PROFILE } from "./data/portfolioData";

const VALID_TABS: TabKey[] = ["projects", "research", "coursework", "leetcode"];

function getInitialTab(): TabKey {
  const hash = window.location.hash.replace("#", "") as TabKey;
  return VALID_TABS.includes(hash) ? hash : "projects";
}

export const App: React.FC = () => {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [activeTab, setActiveTab] = useState<TabKey>(getInitialTab);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace("#", "") as TabKey;
      if (VALID_TABS.includes(hash)) {
        setActiveTab(hash);
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const handleSelectTab = (tab: TabKey, scrollToShowcase = false) => {
    setActiveTab(tab);
    window.history.replaceState(null, "", `#${tab}`);
    if (scrollToShowcase) {
      document.getElementById("showcase")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="nav-brand">
            <SfcCrest size={26} />
            <span>Saimon Ahmed</span>
          </a>

          <div className="nav-links">
            <a href="#projects" onClick={() => handleSelectTab("projects", true)}>
              Projects
            </a>
            <a href="#research" onClick={() => handleSelectTab("research", true)}>
              Research
            </a>
            <a href="#coursework" onClick={() => handleSelectTab("coursework", true)}>
              Coursework
            </a>
            <a href="#leetcode" onClick={() => handleSelectTab("leetcode", true)}>
              LeetCode
            </a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
          </div>

          <div className="nav-actions">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
              style={{ padding: "0.45rem 0.85rem", fontSize: "0.82rem" }}
            >
              <FileDown size={15} /> Resume
            </a>
            <button
              type="button"
              className="icon-btn"
              aria-label="Toggle dark/light theme"
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </div>
      </nav>

      <main>
        <Hero onSelectTab={(tab) => handleSelectTab(tab, true)} />
        <TabbedShowcase activeTab={activeTab} onTabChange={(tab) => handleSelectTab(tab, false)} />
        <ExperienceAndSkills />
      </main>

      <footer className="footer" id="contact">
        <div className="container footer-inner">
          <div>
            <strong style={{ color: "var(--text)" }}>Saimon Ahmed</strong> — M.S. CS Candidate
            &amp; Applied Mathematician • {PROFILE.location}
          </div>
          <div className="social-row">
            <a href={`mailto:${PROFILE.email}`} className="social-chip">
              <Mail size={14} /> {PROFILE.email}
            </a>
            <a href={`mailto:${PROFILE.collegeEmail}`} className="social-chip">
              <Mail size={14} /> {PROFILE.collegeEmail}
            </a>
            <a href={PROFILE.links.github} target="_blank" rel="noreferrer" className="social-chip">
              <GithubIcon size={14} /> GitHub
            </a>
            <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer" className="social-chip">
              <LinkedinIcon size={14} /> LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default App;
