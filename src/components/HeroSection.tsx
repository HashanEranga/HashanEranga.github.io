"use client";

import React from "react";
import { profile, signalMetrics } from "@/data/cv";
import { DomainIcon } from "./DomainIcon";
import {
  IconActivity,
  IconArrowUpRight,
  IconBookOpen,
  IconCheck,
  IconChevronDown,
  IconCopy,
  IconDownload,
  IconGithub,
  IconGraduation,
  IconLinkedin,
  IconMail,
  IconMapPin,
  IconPhone,
  IconSparkles,
} from "./Icons";

interface HeroSectionProps {
  copiedKey: string | null;
  onCopy: (key: string, value: string, label: string) => void;
}

export function HeroSection({ copiedKey, onCopy }: HeroSectionProps) {
  return (
    <section id="overview" className="hero">
      <div className="container">
        <div className="hero-grid hero-grid-compact">
          <div>
            <div className="status-chip">
              <span className="status-dot" aria-hidden="true" />
              <span>Senior Software Engineer · AI &amp; ML Research</span>
            </div>

            <h1 className="hero-name">{profile.name}</h1>

            <p className="hero-role">
              <span>{profile.title}</span>
              <span className="hero-role-sep">|</span>
              <span>Generative AI, RAG, Agentic AI &amp; Machine Learning</span>
            </p>

            <p className="hero-summary">{profile.shortPitch}</p>

            {/* High-signal icon-led visual proof pills */}
            <div className="visual-proof-row" aria-label="Key Focus">
              <span className="proof-pill">
                <IconActivity size={16} />
                <span>Production Healthcare AI</span>
              </span>
              <span className="proof-pill">
                <IconSparkles size={16} />
                <span>Semantic Kernel · LangChain · MCP</span>
              </span>
              <span className="proof-pill proof-pill-amber">
                <IconBookOpen size={16} />
                <span>Emerald Published Researcher</span>
              </span>
              <span className="proof-pill">
                <IconGraduation size={16} />
                <span>MSc AI · Kingston UK</span>
              </span>
            </div>

            <div className="hero-actions">
              <a
                href={profile.cvPdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <IconDownload size={16} />
                <span>Download CV</span>
              </a>

              <a href="#research" className="btn btn-secondary">
                <IconBookOpen size={16} />
                <span>Publications</span>
              </a>

              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => onCopy("hero-email", profile.email, "Email address")}
              >
                {copiedKey === "hero-email" ? (
                  <>
                    <IconCheck size={16} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <IconCopy size={16} />
                    <span>Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Full CV Summary preserved in native <details> for zero SEO loss */}
            <details className="cv-disclosure" style={{ marginTop: 20 }}>
              <summary className="cv-disclosure-summary">
                <span>Read full CV summary</span>
                <IconChevronDown size={15} />
              </summary>
              <p className="cv-disclosure-body">{profile.summary}</p>
            </details>
          </div>

          {/* Streamlined Visual Identity Card */}
          <aside className="profile-visual-card" aria-label="Profile Snapshot">
            <div className="profile-visual-head">
              <div className="portrait-frame portrait-frame-lg">
                <picture>
                  <source srcSet={profile.portraitWebp} type="image/webp" />
                  <img
                    src={profile.portraitJpg}
                    alt={`${profile.name} — ${profile.title}`}
                    width={120}
                    height={120}
                    loading="eager"
                  />
                </picture>
              </div>
              <div>
                <h2 className="profile-visual-name">{profile.name}</h2>
                <p className="profile-visual-role">
                  Cloud Solutions International
                </p>
                <span className="dossier-loc">
                  <IconMapPin size={14} />
                  <span>{profile.location}</span>
                </span>
              </div>
            </div>

            <div className="quick-icon-grid" aria-label="Direct Profiles">
              <a
                href={profile.github}
                target="_blank"
                rel="me noopener noreferrer"
                className="quick-icon-tile"
              >
                <IconGithub size={19} />
                <span>GitHub</span>
                <IconArrowUpRight size={14} />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="me noopener noreferrer"
                className="quick-icon-tile"
              >
                <IconLinkedin size={19} />
                <span>LinkedIn</span>
                <IconArrowUpRight size={14} />
              </a>

              <a
                href={profile.researchGate}
                target="_blank"
                rel="me noopener noreferrer"
                className="quick-icon-tile quick-icon-tile-amber"
              >
                <IconBookOpen size={19} />
                <span>ResearchGate</span>
                <IconArrowUpRight size={14} />
              </a>

              <a href={profile.emailHref} className="quick-icon-tile">
                <IconMail size={19} />
                <span>Email</span>
                <IconArrowUpRight size={14} />
              </a>
            </div>

            <div className="dossier-footer">
              <a href={profile.phoneHref} className="inline-profile-link">
                <IconPhone size={14} />
                <span>{profile.phone}</span>
              </a>
              <span style={{ color: "var(--emerald)" }}>Colombo · LK</span>
            </div>
          </aside>
        </div>

        <div className="signal-grid" aria-label="Key CV Highlights">
          {signalMetrics.map((metric) => (
            <div key={metric.label} className="signal-card">
              <div className="signal-card-top">
                <span
                  className={`icon-emblem ${
                    metric.accent === "amber"
                      ? "icon-emblem-amber"
                      : "icon-emblem-emerald"
                  }`}
                >
                  <DomainIcon name={metric.icon} size={19} />
                </span>
                <div
                  className={`signal-value ${
                    metric.accent && metric.accent !== "neutral"
                      ? metric.accent
                      : ""
                  }`}
                >
                  {metric.value}
                </div>
              </div>
              <div className="signal-label">{metric.label}</div>
              <div className="signal-detail">{metric.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
