"use client";

import React, { useState } from "react";
import { experiences } from "@/data/cv";
import { IconBriefcase, IconChevronDown } from "./Icons";

interface ExperienceSectionProps {
  onFilterSkill: (skill: string) => void;
}

export function ExperienceSection({ onFilterSkill }: ExperienceSectionProps) {
  const [expandAll, setExpandAll] = useState(false);

  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">
              <IconBriefcase size={15} />
              <span>Experience</span>
            </span>
            <h2 className="section-title">Career Timeline</h2>
          </div>

          <div className="filter-bar">
            <button
              type="button"
              className={`filter-pill ${!expandAll ? "active" : ""}`}
              onClick={() => setExpandAll(false)}
            >
              Compact View
            </button>
            <button
              type="button"
              className={`filter-pill ${expandAll ? "active" : ""}`}
              onClick={() => setExpandAll(true)}
            >
              Expand All Details
            </button>
          </div>
        </div>

        <div className="timeline">
          {experiences.map((exp) => (
            <article
              key={exp.id}
              id={`exp-${exp.id}`}
              className={`timeline-item ${
                exp.isCurrent ? "timeline-item-current" : ""
              }`}
            >
              <span
                className={`timeline-node ${
                  exp.isCurrent ? "timeline-node-current" : ""
                }`}
                aria-hidden="true"
              />

              <div className="exp-head">
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <span
                    className={`icon-emblem ${
                      exp.isCurrent ? "icon-emblem-emerald" : ""
                    }`}
                  >
                    <IconBriefcase size={18} />
                  </span>
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        flexWrap: "wrap",
                      }}
                    >
                      <h3 className="exp-role">{exp.role}</h3>
                      {exp.isCurrent && (
                        <span className="badge badge-emerald">Current</span>
                      )}
                    </div>
                    <p className="exp-company">{exp.company}</p>
                  </div>
                </div>

                <div className="exp-meta">
                  <span>{exp.period}</span>
                  <span>{exp.location}</span>
                </div>
              </div>

              <p className="exp-headline">{exp.headline}</p>

              <div className="tag-list" style={{ marginTop: 14 }}>
                {exp.tags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className="tag"
                    onClick={() => onFilterSkill(tag)}
                    title={`Filter skills matching ${tag}`}
                    style={{ cursor: "pointer" }}
                  >
                    {tag}
                  </button>
                ))}
              </div>

              {/* Native <details> keeps 100% of CV bullets in static HTML for SEO */}
              <details
                key={`${exp.id}-${expandAll}`}
                open={expandAll}
                className="cv-disclosure"
                style={{ marginTop: 16 }}
              >
                <summary className="cv-disclosure-summary">
                  <span>
                    View {exp.bullets.length}{" "}
                    {exp.bullets.length === 1
                      ? "CV responsibility"
                      : "CV responsibilities"}
                  </span>
                  <IconChevronDown size={15} />
                </summary>
                <ul className="exp-bullets" style={{ marginTop: 12 }}>
                  {exp.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
