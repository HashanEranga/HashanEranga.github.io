"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { education, profile, publications } from "@/data/cv";
import {
  IconArrowUpRight,
  IconBookOpen,
  IconCheck,
  IconChevronDown,
  IconCopy,
  IconGraduation,
} from "./Icons";

interface ResearchSectionProps {
  copiedKey: string | null;
  onCopy: (key: string, value: string, label: string) => void;
  onSelectProject: (projectId: string) => void;
}

type PubFilter = "all" | "journal" | "conference";

export function ResearchSection({
  copiedKey,
  onCopy,
  onSelectProject,
}: ResearchSectionProps) {
  const [filter, setFilter] = useState<PubFilter>("all");

  const filteredPublications = useMemo(() => {
    if (filter === "all") return publications;
    return publications.filter((p) => p.type === filter);
  }, [filter]);

  const msc = education.find((e) => e.id === "msc-ai");

  return (
    <section id="research" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow eyebrow-amber">
              <IconBookOpen size={15} />
              <span>Research &amp; Publications</span>
            </span>
            <h2 className="section-title">Peer-Reviewed ML Research</h2>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter publications">
            <button
              type="button"
              role="tab"
              aria-selected={filter === "all"}
              className={`filter-pill ${filter === "all" ? "active-amber" : ""}`}
              onClick={() => setFilter("all")}
            >
              <span>All</span>
              <span className="filter-count">{publications.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "journal"}
              className={`filter-pill ${
                filter === "journal" ? "active-amber" : ""
              }`}
              onClick={() => setFilter("journal")}
            >
              <span>Journal</span>
              <span className="filter-count">
                {publications.filter((p) => p.type === "journal").length}
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "conference"}
              className={`filter-pill ${
                filter === "conference" ? "active-amber" : ""
              }`}
              onClick={() => setFilter("conference")}
            >
              <span>Conference</span>
              <span className="filter-count">
                {publications.filter((p) => p.type === "conference").length}
              </span>
            </button>

            <Link href="/research/" className="btn btn-sm btn-secondary">
              <span>Archive</span>
              <IconArrowUpRight size={14} />
            </Link>

            <a
              href={profile.researchGate}
              target="_blank"
              rel="me noopener noreferrer"
              className="btn btn-sm btn-ghost"
            >
              <span>ResearchGate</span>
              <IconArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="pub-stack">
          {filteredPublications.map((pub) => {
            const isFeatured = pub.type === "journal";
            const bibKey = `bib-${pub.id}`;

            return (
              <article
                key={pub.id}
                id={`pub-${pub.id}`}
                className={`pub-card ${isFeatured ? "pub-card-featured" : ""}`}
              >
                <div className="pub-meta-row">
                  <div className="pub-badges">
                    <span
                      className={`badge ${
                        isFeatured ? "badge-amber" : "badge-neutral"
                      }`}
                    >
                      {pub.type === "journal" ? "Journal · Emerald" : pub.venueShort}
                    </span>
                    <time dateTime={pub.year} className="badge badge-neutral">
                      {pub.dateLabel}
                    </time>
                  </div>

                  {pub.doi && pub.doiUrl && (
                    <a
                      href={pub.doiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="repo-link"
                    >
                      <span>doi:{pub.doi}</span>
                      <IconArrowUpRight size={14} />
                    </a>
                  )}
                </div>

                <h3 className="pub-title">
                  <Link
                    href={`/research/${pub.slug}/`}
                    className="pub-title-link"
                  >
                    {pub.title}
                  </Link>
                </h3>

                <p className="pub-authors">
                  {pub.authorsPrefix}
                  <span className="pub-author-self">{pub.authorHighlight}</span>
                  {pub.authorsSuffix} ·{" "}
                  <span style={{ color: "var(--ink-muted)" }}>
                    {pub.venueShort}
                  </span>
                </p>

                {/* Visual KPI Stat Boxes */}
                <div className="pub-metrics-grid">
                  {pub.metrics.map((m) => (
                    <div key={m.label} className="pub-metric-box">
                      <div className="pub-metric-val">{m.value}</div>
                      <div className="pub-metric-label">{m.label}</div>
                      {m.sub && <div className="pub-metric-sub">{m.sub}</div>}
                    </div>
                  ))}
                </div>

                {/* Visual Progress / Comparison Bars for Immediate Scannability */}
                {pub.comparison && (
                  <div className="comparison-panel">
                    <div className="comparison-head">
                      <span>{pub.comparison.label}</span>
                      <span className="badge badge-emerald">
                        {pub.comparison.pValue}
                      </span>
                    </div>
                    <div className="comparison-bars">
                      <div className="comp-row">
                        <span style={{ color: "var(--emerald)", fontWeight: 600 }}>
                          {pub.comparison.modelLabel}
                        </span>
                        <div className="comp-track">
                          <div
                            className="comp-bar-model"
                            style={{
                              width: `${
                                (pub.comparison.modelValue /
                                  pub.comparison.baselineValue) *
                                100
                              }%`,
                            }}
                          />
                        </div>
                        <span
                          className="comp-val"
                          style={{ color: "var(--emerald)" }}
                        >
                          {pub.comparison.modelValue} {pub.comparison.unit}
                        </span>
                      </div>

                      <div className="comp-row">
                        <span style={{ color: "var(--ink-muted)" }}>
                          {pub.comparison.baselineLabel}
                        </span>
                        <div className="comp-track">
                          <div
                            className="comp-bar-baseline"
                            style={{ width: "100%" }}
                          />
                        </div>
                        <span
                          className="comp-val"
                          style={{ color: "var(--ink-muted)" }}
                        >
                          {pub.comparison.baselineValue} {pub.comparison.unit}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {pub.id === "biirc-2025" && (
                  <div className="visual-meter">
                    <div className="visual-meter-head">
                      <span>Custom MLP Fit (R² = 0.84) vs RF · XGBoost · SVR</span>
                      <span style={{ color: "var(--emerald)", fontWeight: 600 }}>
                        84% variance explained
                      </span>
                    </div>
                    <div className="comp-track">
                      <div className="comp-bar-model" style={{ width: "84%" }} />
                    </div>
                  </div>
                )}

                {pub.id === "ipurse-2025" && (
                  <div className="visual-meter">
                    <div className="visual-meter-head">
                      <span>PredictGL Usability Confidence (n = 40 users · n = 31 experts)</span>
                      <span style={{ color: "var(--amber)", fontWeight: 600 }}>
                        90% higher confidence
                      </span>
                    </div>
                    <div className="comp-track">
                      <div className="comp-bar-amber" style={{ width: "90%" }} />
                    </div>
                  </div>
                )}

                {/* Full bibliographic summary preserved in DOM for SEO */}
                <details className="cv-disclosure" style={{ marginTop: 14 }}>
                  <summary className="cv-disclosure-summary">
                    <span>Abstract &amp; full venue citation</span>
                    <IconChevronDown size={15} />
                  </summary>
                  <p className="cv-disclosure-body">
                    <strong>{pub.venueFull}.</strong> {pub.summary}
                  </p>
                </details>

                <div className="pub-actions">
                  <Link
                    href={`/research/${pub.slug}/`}
                    className="btn btn-sm btn-secondary"
                  >
                    <span>Paper Page</span>
                    <IconArrowUpRight size={14} />
                  </Link>

                  {pub.doiUrl && (
                    <a
                      href={pub.doiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-ghost"
                    >
                      <span>DOI</span>
                      <IconArrowUpRight size={14} />
                    </a>
                  )}

                  <button
                    type="button"
                    className="btn btn-sm btn-ghost"
                    onClick={() => onCopy(bibKey, pub.bibtex, "BibTeX citation")}
                  >
                    {copiedKey === bibKey ? (
                      <>
                        <IconCheck size={14} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <IconCopy size={14} />
                        <span>BibTeX</span>
                      </>
                    )}
                  </button>

                  {pub.relatedProjectId && (
                    <button
                      type="button"
                      className="btn btn-sm btn-ghost"
                      onClick={() => onSelectProject(pub.relatedProjectId!)}
                    >
                      <span>PredictGL</span>
                      <IconArrowUpRight size={14} />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {msc && (
          <div className="dissertation-banner">
            <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
              <span className="icon-emblem icon-emblem-emerald icon-emblem-lg">
                <IconGraduation size={22} />
              </span>
              <div>
                <span className="eyebrow">
                  <span>Ongoing MSc Dissertation · {msc.institution}</span>
                </span>
                <h3>
                  LoRA Fine-Tuning &amp; Runtime Monitoring for Clinical AI Agents
                </h3>
                <p>
                  Detecting patient-state errors in clinical AI agents ·{" "}
                  {msc.period}
                </p>
              </div>
            </div>
            <a href="#credentials" className="btn btn-sm btn-secondary">
              <span>Education</span>
              <IconArrowUpRight size={14} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
