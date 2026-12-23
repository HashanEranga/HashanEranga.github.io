"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { projects, type ProjectItem } from "@/data/cv";
import { DomainIcon } from "./DomainIcon";
import {
  IconArrowUpRight,
  IconBookOpen,
  IconGithub,
  IconLayers,
} from "./Icons";

interface ProjectsSectionProps {
  onInspectProject: (project: ProjectItem) => void;
}

type CategoryFilter = "all" | "genai" | "ml";

export function ProjectsSection({ onInspectProject }: ProjectsSectionProps) {
  const [category, setCategory] = useState<CategoryFilter>("all");

  const filtered = useMemo(() => {
    if (category === "all") return projects;
    return projects.filter((p) => p.category === category);
  }, [category]);

  const genaiCount = projects.filter((p) => p.category === "genai").length;
  const mlCount = projects.filter((p) => p.category === "ml").length;

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">
              <IconLayers size={15} />
              <span>Projects</span>
            </span>
            <h2 className="section-title">AI &amp; ML Systems</h2>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter projects">
            <button
              type="button"
              role="tab"
              aria-selected={category === "all"}
              className={`filter-pill ${category === "all" ? "active" : ""}`}
              onClick={() => setCategory("all")}
            >
              <span>All</span>
              <span className="filter-count">{projects.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={category === "genai"}
              className={`filter-pill ${category === "genai" ? "active" : ""}`}
              onClick={() => setCategory("genai")}
            >
              <span>GenAI &amp; Agents</span>
              <span className="filter-count">{genaiCount}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={category === "ml"}
              className={`filter-pill ${category === "ml" ? "active-amber" : ""}`}
              onClick={() => setCategory("ml")}
            >
              <span>ML &amp; Vision</span>
              <span className="filter-count">{mlCount}</span>
            </button>
          </div>
        </div>

        <div className="projects-grid">
          {filtered.map((project) => (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className="project-card"
            >
              <div className="project-card-head">
                <span
                  className={`icon-emblem icon-emblem-lg ${
                    project.category === "genai"
                      ? "icon-emblem-emerald"
                      : "icon-emblem-amber"
                  }`}
                >
                  <DomainIcon name={project.icon} size={22} />
                </span>

                <div className="project-head-meta">
                  <div className="pub-badges">
                    <span
                      className={`badge ${
                        project.category === "genai"
                          ? "badge-emerald"
                          : "badge-amber"
                      }`}
                    >
                      {project.keyStat}
                    </span>
                    {project.status && (
                      <span className="badge badge-neutral">
                        {project.status}
                      </span>
                    )}
                  </div>
                  <time dateTime={project.year} className="project-year">
                    {project.year}
                  </time>
                </div>
              </div>

              <h3 className="project-title">
                <Link
                  href={`/projects/${project.id}/`}
                  className="project-title-link"
                >
                  {project.title}
                </Link>
              </h3>

              <p className="project-tagline">{project.tagline}</p>

              <div className="tag-list" style={{ marginTop: 14 }}>
                {project.stack.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-footer">
                {project.repoUrl && project.repoName ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="repo-link"
                  >
                    <IconGithub size={15} />
                    <span>{project.repoName}</span>
                    <IconArrowUpRight size={14} />
                  </a>
                ) : (
                  <span className="badge badge-neutral">Private Architecture</span>
                )}

                <div
                  style={{
                    display: "flex",
                    gap: 8,
                    alignItems: "center",
                    flexWrap: "wrap",
                  }}
                >
                  {project.relatedPublicationIds &&
                    project.relatedPublicationIds.length > 0 && (
                      <Link href="/research/" className="btn btn-sm btn-ghost">
                        <IconBookOpen size={14} />
                        <span>3 Papers</span>
                      </Link>
                    )}
                  <Link
                    href={`/projects/${project.id}/`}
                    className="btn btn-sm btn-ghost"
                  >
                    <span>Details</span>
                    <IconArrowUpRight size={14} />
                  </Link>
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    onClick={() => onInspectProject(project)}
                  >
                    <span>Architecture</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
