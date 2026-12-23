"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { profile } from "@/data/cv";
import { IconDownload, IconMoon, IconSun } from "./Icons";

export function SubpageHeader() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    if (current === "light" || current === "dark") {
      setTheme(current);
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("he-theme", next);
      } catch {
        // Ignore private browsing storage errors
      }
      return next;
    });
  };

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <Link href="/" className="brand-link">
          <span className="brand-mark">{profile.initials}</span>
          <span className="brand-meta">
            <span className="brand-name">{profile.name}</span>
            <span className="brand-sub">AI ENGINEER · ML RESEARCH</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Secondary navigation">
          <Link href="/" className="nav-link">
            Portfolio
          </Link>
          <Link href="/#experience" className="nav-link">
            Experience
          </Link>
          <Link href="/#credentials" className="nav-link">
            Education
          </Link>
          <Link href="/research/" className="nav-link">
            Research
          </Link>
          <Link href="/#projects" className="nav-link">
            Projects
          </Link>
          <Link href="/#skills" className="nav-link">
            Skills
          </Link>
          <Link href="/#contact" className="nav-link">
            Contact
          </Link>
        </nav>

        <div className="topbar-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {theme === "dark" ? <IconSun size={16} /> : <IconMoon size={16} />}
          </button>

          <a
            href={profile.cvPdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <IconDownload size={14} />
            <span>CV PDF</span>
          </a>
        </div>
      </div>
    </header>
  );
}
