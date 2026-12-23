"use client";

import React from "react";
import { profile } from "@/data/cv";
import {
  IconArrowUpRight,
  IconBookOpen,
  IconCheck,
  IconCopy,
  IconDownload,
  IconGithub,
  IconLinkedin,
  IconMail,
  IconMapPin,
  IconPhone,
} from "./Icons";

interface ContactFooterProps {
  copiedKey: string | null;
  onCopy: (key: string, value: string, label: string) => void;
}

export function ContactFooter({ copiedKey, onCopy }: ContactFooterProps) {
  return (
    <>
      <section id="contact" className="section">
        <div className="container">
          <div className="contact-card">
            <div>
              <span className="eyebrow">
                <IconMail size={15} />
                <span>Contact</span>
              </span>
              <h2 className="contact-heading">Let&apos;s Connect</h2>
              <p className="section-lead" style={{ marginTop: 10 }}>
                {profile.location} · AI Engineering, RAG, Agentic AI &amp; ML
                Research.
              </p>

              <div className="hero-actions" style={{ marginTop: 22 }}>
                <a href={profile.emailHref} className="btn btn-primary">
                  <IconMail size={16} />
                  <span>Send Email</span>
                </a>
                <a
                  href={profile.cvPdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <IconDownload size={16} />
                  <span>Download CV</span>
                </a>
              </div>
            </div>

            <address className="contact-list">
              <div className="contact-item">
                <div className="contact-item-left">
                  <IconMail size={15} />
                  <a href={profile.emailHref} className="contact-item-val">
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  style={{ width: 30, height: 30 }}
                  onClick={() =>
                    onCopy("footer-email", profile.email, "Email address")
                  }
                  aria-label="Copy email address"
                >
                  {copiedKey === "footer-email" ? (
                    <IconCheck size={14} />
                  ) : (
                    <IconCopy size={14} />
                  )}
                </button>
              </div>

              <a href={profile.phoneHref} className="contact-item">
                <div className="contact-item-left">
                  <IconPhone size={15} />
                  <span className="contact-item-val">{profile.phone}</span>
                </div>
                <span className="badge badge-neutral">Call</span>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="me noopener noreferrer"
                className="contact-item"
              >
                <div className="contact-item-left">
                  <IconLinkedin size={16} />
                  <span className="contact-item-val">
                    {profile.linkedinLabel}
                  </span>
                </div>
                <IconArrowUpRight size={15} />
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="me noopener noreferrer"
                className="contact-item"
              >
                <div className="contact-item-left">
                  <IconGithub size={16} />
                  <span className="contact-item-val">
                    {profile.githubLabel}
                  </span>
                </div>
                <IconArrowUpRight size={15} />
              </a>

              <a
                href={profile.researchGate}
                target="_blank"
                rel="me noopener noreferrer"
                className="contact-item"
              >
                <div className="contact-item-left">
                  <IconBookOpen size={16} />
                  <span className="contact-item-val">
                    ResearchGate · Hashan Perera
                  </span>
                </div>
                <IconArrowUpRight size={15} />
              </a>
            </address>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className="brand-mark" style={{ width: 28, height: 28, fontSize: 11 }}>
              {profile.initials}
            </span>
            <span>
              {profile.name} · {profile.headline}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <IconMapPin size={13} />
              <span>{profile.location}</span>
            </span>
            <a
              href={profile.cvPdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-profile-link"
            >
              <span>CV Source PDF</span>
              <IconArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
