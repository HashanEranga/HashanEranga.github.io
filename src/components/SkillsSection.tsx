"use client";

import React, { useMemo } from "react";
import { skillGroups } from "@/data/cv";
import { DomainIcon } from "./DomainIcon";
import { IconLayers, IconSearch, IconX } from "./Icons";

interface SkillsSectionProps {
  query: string;
  onQueryChange: (value: string) => void;
}

export function SkillsSection({ query, onQueryChange }: SkillsSectionProps) {
  const trimmed = query.trim().toLowerCase();

  const visibleGroups = useMemo(() => {
    if (!trimmed) return skillGroups;
    return skillGroups.filter(
      (g) =>
        g.category.toLowerCase().includes(trimmed) ||
        g.items.some((item) => item.toLowerCase().includes(trimmed))
    );
  }, [trimmed]);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">
              <IconLayers size={15} />
              <span>Core Skills</span>
            </span>
            <h2 className="section-title">Capability Matrix</h2>
          </div>

          <div className="search-box">
            <span className="search-box-icon" aria-hidden="true">
              <IconSearch size={16} />
            </span>
            <input
              type="text"
              className="search-input"
              placeholder="Filter skills (MCP, QLoRA, Langfuse, K8s)..."
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              aria-label="Filter core skills"
            />
            {query && (
              <button
                type="button"
                className="search-clear"
                onClick={() => onQueryChange("")}
                aria-label="Clear skill filter"
              >
                <IconX size={15} />
              </button>
            )}
          </div>
        </div>

        <div className="skills-controls" aria-label="Quick skill filters">
          <button
            type="button"
            className={`filter-pill ${trimmed === "" ? "active" : ""}`}
            onClick={() => onQueryChange("")}
          >
            All ({skillGroups.length})
          </button>
          {["MCP", "RAG", "LoRA", "Langfuse", "Kubernetes", "Python"].map(
            (term) => (
              <button
                key={term}
                type="button"
                className={`filter-pill ${
                  trimmed === term.toLowerCase() ? "active" : ""
                }`}
                onClick={() =>
                  onQueryChange(trimmed === term.toLowerCase() ? "" : term)
                }
              >
                {term}
              </button>
            )
          )}
        </div>

        {visibleGroups.length === 0 ? (
          <div className="cred-panel">
            <p className="muted-copy" style={{ margin: 0 }}>
              No skill matched &ldquo;{query}&rdquo;.{" "}
              <button
                type="button"
                className="repo-link"
                style={{ background: "none", border: "none", padding: 0 }}
                onClick={() => onQueryChange("")}
              >
                Reset
              </button>
            </p>
          </div>
        ) : (
          <div className="skills-grid">
            {visibleGroups.map((group) => (
              <article key={group.id} className="skill-card">
                <div className="skill-card-head">
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span className="icon-emblem icon-emblem-emerald">
                      <DomainIcon name={group.icon} size={18} />
                    </span>
                    <h3 className="skill-card-title">{group.category}</h3>
                  </div>
                  <span className="skill-card-count">{group.items.length}</span>
                </div>
                <div className="skill-chips">
                  {group.items.map((item) => {
                    const isMatch =
                      trimmed.length > 0 &&
                      item.toLowerCase().includes(trimmed);
                    return (
                      <span
                        key={item}
                        className={`skill-chip ${
                          isMatch ? "skill-chip-match" : ""
                        }`}
                      >
                        {item}
                      </span>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
