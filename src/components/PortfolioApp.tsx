"use client";

import React, { useCallback, useEffect, useState } from "react";
import { profile, projects, type ProjectItem } from "@/data/cv";
import { CommandPalette } from "./CommandPalette";
import { ContactFooter } from "./ContactFooter";
import { CredentialsSection } from "./CredentialsSection";
import { ExperienceSection } from "./ExperienceSection";
import { HeroSection } from "./HeroSection";
import {
  IconCheck,
  IconDownload,
  IconMenu,
  IconMoon,
  IconSearch,
  IconSun,
  IconX,
} from "./Icons";
import { ProjectBriefModal } from "./ProjectBriefModal";
import { ProjectsSection } from "./ProjectsSection";
import { ResearchSection } from "./ResearchSection";
import { SkillsSection } from "./SkillsSection";

const NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "experience", label: "Experience" },
  { id: "credentials", label: "Education" },
  { id: "research", label: "Research" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export function PortfolioApp() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [activeSection, setActiveSection] = useState<string>("overview");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(
    null
  );
  const [skillQuery, setSkillQuery] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    if (current === "light" || current === "dark") {
      setTheme(current);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("he-theme", next);
      } catch {
        // Ignore storage errors in private browsing
      }
      return next;
    });
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2400);
  }, []);

  const handleCopy = useCallback(
    async (key: string, value: string, label: string) => {
      try {
        await navigator.clipboard.writeText(value);
        setCopiedKey(key);
        showToast(`${label} copied to clipboard`);
        window.setTimeout(() => {
          setCopiedKey((prev) => (prev === key ? null : prev));
        }, 2000);
      } catch {
        showToast(`Could not access clipboard for ${label}`);
      }
    },
    [showToast]
  );

  const handleFilterSkill = useCallback((term: string) => {
    setSkillQuery(term);
    requestAnimationFrame(() => {
      document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
    });
  }, []);

  const handleSelectProjectById = useCallback((projectId: string) => {
    const found = projects.find((p) => p.id === projectId);
    if (found) {
      setInspectedProject(found);
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      setScrollProgress(ratio);

      const offset = window.scrollY + 140;
      let current: string = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= offset) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <div className="page-backdrop" aria-hidden="true" />

      <div className="progress-track" aria-hidden="true">
        <div
          className="progress-fill"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <div className="site-wrapper">
        <header className="topbar">
          <div className="container topbar-inner">
            <a href="#overview" className="brand-link">
              <span className="brand-mark">{profile.initials}</span>
              <span className="brand-meta">
                <span className="brand-name">{profile.name}</span>
                <span className="brand-sub">AI ENGINEER · ML RESEARCH</span>
              </span>
            </a>

            <nav className="nav-links" aria-label="Primary navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link ${
                    activeSection === item.id ? "active" : ""
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="topbar-actions">
              <button
                type="button"
                className="cmd-trigger"
                onClick={() => setCmdOpen(true)}
                aria-label="Open quick search"
              >
                <IconSearch size={14} />
                <span className="cmd-trigger-label">Search</span>
                <span className="kbd">⌘K</span>
              </button>

              <button
                type="button"
                className="icon-btn"
                onClick={toggleTheme}
                aria-label={
                  theme === "dark"
                    ? "Switch to light mode"
                    : "Switch to dark mode"
                }
                title={
                  theme === "dark"
                    ? "Switch to light mode"
                    : "Switch to dark mode"
                }
              >
                {theme === "dark" ? (
                  <IconSun size={16} />
                ) : (
                  <IconMoon size={16} />
                )}
              </button>

              <a
                href={profile.cvPdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <IconDownload size={14} />
                <span>CV</span>
              </a>

              <button
                type="button"
                className="icon-btn mobile-menu-btn"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <IconX size={17} /> : <IconMenu size={17} />}
              </button>
            </div>
          </div>

          {mobileOpen && (
            <nav className="mobile-nav-panel" aria-label="Mobile navigation">
              <div className="mobile-nav-grid">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`mobile-nav-item ${
                      activeSection === item.id ? "active" : ""
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </nav>
          )}
        </header>

        <main id="main-content">
          <HeroSection copiedKey={copiedKey} onCopy={handleCopy} />

          <ExperienceSection onFilterSkill={handleFilterSkill} />

          <CredentialsSection />

          <ResearchSection
            copiedKey={copiedKey}
            onCopy={handleCopy}
            onSelectProject={handleSelectProjectById}
          />

          <ProjectsSection onInspectProject={setInspectedProject} />

          <SkillsSection query={skillQuery} onQueryChange={setSkillQuery} />

          <ContactFooter copiedKey={copiedKey} onCopy={handleCopy} />
        </main>
      </div>

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onToggleTheme={toggleTheme}
        onCopyEmail={() =>
          handleCopy("cmd-email", profile.email, "Email address")
        }
        onInspectProject={setInspectedProject}
        onFilterSkill={handleFilterSkill}
      />

      <ProjectBriefModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <IconCheck size={15} />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}
