"use client";

import React, { useEffect } from "react";
import { publications, type ProjectItem } from "@/data/cv";
import { IconArrowUpRight, IconBookOpen, IconGithub, IconX } from "./Icons";

interface ProjectBriefModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectBriefModal({
  project,
  onClose,
}: ProjectBriefModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, project]);

  if (!project) return null;

  const linkedPapers = project.relatedPublicationIds
    ? publications.filter((p) => project.relatedPublicationIds?.includes(p.id))
    : [];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} technical brief`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="drawer-dialog">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 16,
          }}
        >
          <div className="pub-badges">
            <span
              className={`badge ${
                project.category === "genai" ? "badge-emerald" : "badge-amber"
              }`}
            >
              {project.categoryLabel}
            </span>
            <span className="badge badge-neutral">{project.year}</span>
            {project.status && (
              <span className="badge badge-neutral">{project.status}</span>
            )}
          </div>

          <button
            type="button"
            className="icon-btn"
            style={{ width: 32, height: 32, flexShrink: 0 }}
            onClick={onClose}
            aria-label="Close technical brief"
          >
            <IconX size={15} />
          </button>
        </div>

        <h2
          style={{
            margin: "16px 0 0",
            fontFamily: "var(--font-serif), Georgia, serif",
            fontSize: 32,
            fontWeight: 400,
            lineHeight: 1.15,
          }}
        >
          {project.title}
        </h2>

        <div className="tag-list" style={{ marginTop: 14 }}>
          {project.highlights.map((h) => (
            <span key={h} className="badge badge-emerald">
              {h}
            </span>
          ))}
        </div>

        <div style={{ marginTop: 20 }}>
          <div className="dossier-key">CV Specification</div>
          <ul className="exp-bullets" style={{ marginTop: 10 }}>
            {project.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>

        <div style={{ marginTop: 22 }}>
          <div className="dossier-key" style={{ marginBottom: 8 }}>
            System Pipeline Architecture
          </div>
          <div className="pipeline-strip" style={{ marginTop: 0 }}>
            {project.pipeline.map((stage, idx) => (
              <div key={`${project.id}-modal-${idx}`} className="pipeline-node">
                <div className="pipeline-node-title">
                  0{idx + 1} · {stage.label}
                </div>
                <div className="pipeline-node-sub">{stage.sublabel}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 22 }}>
          <div className="dossier-key">Technology Stack</div>
          <div className="tag-list" style={{ marginTop: 10 }}>
            {project.stack.map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {linkedPapers.length > 0 && (
          <div style={{ marginTop: 22 }}>
            <div className="dossier-key" style={{ marginBottom: 8 }}>
              Associated Peer-Reviewed Publications ({linkedPapers.length})
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {linkedPapers.map((paper) => (
                <a
                  key={paper.id}
                  href={`#pub-${paper.id}`}
                  onClick={onClose}
                  className="contact-item"
                  style={{ padding: "10px 14px" }}
                >
                  <div className="contact-item-left">
                    <IconBookOpen size={14} />
                    <span style={{ fontSize: 13 }}>
                      <strong>{paper.venueShort}:</strong> {paper.title}
                    </span>
                  </div>
                  <IconArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </div>
        )}

        <div
          style={{
            marginTop: 26,
            paddingTop: 18,
            borderTop: "1px solid var(--border-subtle)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          {project.repoUrl && project.repoName ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <IconGithub size={14} />
              <span>Open {project.repoName}</span>
              <IconArrowUpRight size={14} />
            </a>
          ) : (
            <span className="muted-copy" style={{ fontSize: 13 }}>
              Private / architecture showcase — no public repository listed in CV.
            </span>
          )}

          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
