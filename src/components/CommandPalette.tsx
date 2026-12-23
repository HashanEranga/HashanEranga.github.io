"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  certifications,
  experiences,
  profile,
  projects,
  publications,
  skillGroups,
  type ProjectItem,
} from "@/data/cv";
import { IconArrowUpRight, IconSearch, IconX } from "./Icons";

interface CommandItem {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  keywords: string;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  onCopyEmail: () => void;
  onInspectProject: (project: ProjectItem) => void;
  onFilterSkill: (term: string) => void;
}

export function CommandPalette({
  open,
  onClose,
  onToggleTheme,
  onCopyEmail,
  onInspectProject,
  onFilterSkill,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const scrollTo = (id: string) => {
      onClose();
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      });
    };

    const list: CommandItem[] = [
      {
        id: "act-cv",
        group: "Quick Actions",
        title: "Download CV (PDF)",
        subtitle: "Open HashanEranga_AI_Engineer_CV.pdf",
        keywords: "resume pdf download cv",
        run: () => {
          onClose();
          window.open(profile.cvPdfPath, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-email",
        group: "Quick Actions",
        title: "Copy Email Address",
        subtitle: profile.email,
        keywords: "contact mail copy email",
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: "act-theme",
        group: "Quick Actions",
        title: "Toggle Light / Dark Theme",
        subtitle: "Switch between Obsidian Slate and Archival Vellum",
        keywords: "theme dark light appearance mode",
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: "act-rg",
        group: "Profiles",
        title: "Open ResearchGate Profile",
        subtitle: profile.researchGate,
        keywords: "researchgate papers publications academic",
        run: () => {
          onClose();
          window.open(profile.researchGate, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-gh",
        group: "Profiles",
        title: "Open GitHub Profile",
        subtitle: profile.githubLabel,
        keywords: "github code repositories",
        run: () => {
          onClose();
          window.open(profile.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-li",
        group: "Profiles",
        title: "Open LinkedIn Profile",
        subtitle: profile.linkedinLabel,
        keywords: "linkedin profile career",
        run: () => {
          onClose();
          window.open(profile.linkedin, "_blank", "noopener,noreferrer");
        },
      },
    ];

    for (const pub of publications) {
      list.push({
        id: `pub-${pub.id}`,
        group: "Research & Publications",
        title: pub.title,
        subtitle: `${pub.venueShort} · ${pub.dateLabel}`,
        keywords: `${pub.venueFull} ${pub.summary} ${pub.doi ?? ""} paper research`,
        run: () => scrollTo(`pub-${pub.id}`),
      });
    }

    for (const project of projects) {
      list.push({
        id: `proj-${project.id}`,
        group: "Projects",
        title: project.title,
        subtitle: `${project.categoryLabel} · ${project.year}`,
        keywords: `${project.stack.join(" ")} ${project.bullets.join(" ")} ${project.repoName ?? ""}`,
        run: () => {
          onClose();
          onInspectProject(project);
        },
      });
    }

    for (const exp of experiences) {
      list.push({
        id: `exp-${exp.id}`,
        group: "Experience",
        title: `${exp.role} — ${exp.company}`,
        subtitle: `${exp.period} · ${exp.location}`,
        keywords: `${exp.bullets.join(" ")} ${exp.tags.join(" ")}`,
        run: () => scrollTo(`exp-${exp.id}`),
      });
    }

    for (const group of skillGroups) {
      list.push({
        id: `skill-${group.id}`,
        group: "Core Skills",
        title: group.category,
        subtitle: group.items.join(" · "),
        keywords: `${group.items.join(" ")} ${group.summary}`,
        run: () => {
          onClose();
          onFilterSkill(group.category);
        },
      });
    }

    for (const cert of certifications) {
      list.push({
        id: `cert-${cert.title}`,
        group: "Certifications",
        title: cert.title,
        subtitle: `${cert.issuer} · ${cert.year}`,
        keywords: `${cert.issuer} ${cert.year} certification`,
        run: () => scrollTo("credentials"),
      });
    }

    return list;
  }, [onClose, onCopyEmail, onFilterSkill, onInspectProject, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 12);
    return items
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0
            ? (prev - 1 + filtered.length) % filtered.length
            : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, filtered, onClose, open]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Search portfolio dossier"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cmd-dialog">
        <div className="cmd-input-row">
          <IconSearch size={17} />
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Search projects, publications, skills, roles, or actions..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            className="icon-btn"
            style={{ width: 28, height: 28 }}
            onClick={onClose}
            aria-label="Close command palette"
          >
            <IconX size={14} />
          </button>
        </div>

        <div className="cmd-results">
          {filtered.length === 0 ? (
            <div style={{ padding: "24px 12px", textAlign: "center" }}>
              <p className="muted-copy" style={{ margin: 0, fontSize: 13.5 }}>
                No matching CV entry found for &ldquo;{query}&rdquo;.
              </p>
            </div>
          ) : (
            filtered.map((item, idx) => {
              const prevGroup = idx > 0 ? filtered[idx - 1].group : null;
              return (
                <React.Fragment key={item.id}>
                  {item.group !== prevGroup && (
                    <div className="cmd-group-label">{item.group}</div>
                  )}
                  <button
                    type="button"
                    className={`cmd-item ${idx === activeIndex ? "selected" : ""}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={item.run}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div className="cmd-item-title">{item.title}</div>
                      <div className="cmd-item-sub">{item.subtitle}</div>
                    </div>
                    <IconArrowUpRight size={14} />
                  </button>
                </React.Fragment>
              );
            })
          )}
        </div>

        <div className="cmd-footer">
          <span>↑↓ Navigate · ↵ Open · Esc Close</span>
          <span>Indexed strictly from CV</span>
        </div>
      </div>
    </div>
  );
}
