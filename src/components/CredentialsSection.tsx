import React from "react";
import { certifications, education, leadership } from "@/data/cv";
import {
  IconAward,
  IconChevronDown,
  IconGraduation,
  IconUsers,
} from "./Icons";

export function CredentialsSection() {
  return (
    <section id="credentials" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">
              <IconGraduation size={15} />
              <span>Credentials</span>
            </span>
            <h2 className="section-title">
              Education, Certifications &amp; Leadership
            </h2>
          </div>
        </div>

        <div className="credentials-grid">
          <div className="cred-column">
            <div className="cred-panel">
              <h3 className="cred-panel-title">
                <span className="icon-emblem icon-emblem-emerald">
                  <IconGraduation size={17} />
                </span>
                <span>Education</span>
              </h3>

              {education.map((edu) => (
                <article key={edu.id} className="edu-item">
                  <div className="edu-head">
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          flexWrap: "wrap",
                        }}
                      >
                        <h4 className="edu-degree">{edu.degree}</h4>
                        {edu.ongoing && (
                          <span className="badge badge-emerald">Ongoing</span>
                        )}
                      </div>
                      <p className="edu-inst">{edu.institution}</p>
                    </div>
                    <div className="edu-period">
                      <div>{edu.period}</div>
                      <div>{edu.location}</div>
                    </div>
                  </div>

                  {edu.bullets && edu.bullets.length > 0 && (
                    <details className="cv-disclosure" style={{ marginTop: 12 }}>
                      <summary className="cv-disclosure-summary">
                        <span>Dissertation &amp; modules</span>
                        <IconChevronDown size={15} />
                      </summary>
                      <ul className="exp-bullets" style={{ marginTop: 10 }}>
                        {edu.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </details>
                  )}
                </article>
              ))}
            </div>

            <div className="cred-panel">
              <h3 className="cred-panel-title">
                <span className="icon-emblem icon-emblem-amber">
                  <IconUsers size={17} />
                </span>
                <span>Teaching &amp; Leadership</span>
              </h3>

              {leadership.map((item) => (
                <article key={item.role} className="edu-item">
                  <div className="edu-head">
                    <div>
                      <h4 className="edu-degree">{item.role}</h4>
                      <p className="edu-inst">{item.organization}</p>
                      {item.bullets && item.bullets.length > 0 && (
                        <p className="cert-issuer" style={{ marginTop: 6 }}>
                          {item.bullets[0]}
                        </p>
                      )}
                    </div>
                    <div className="edu-period">
                      <div>{item.period}</div>
                      <div>{item.location}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="cred-panel">
            <h3 className="cred-panel-title">
              <span className="icon-emblem icon-emblem-emerald">
                <IconAward size={17} />
              </span>
              <span>Certifications ({certifications.length})</span>
            </h3>

            <div className="cert-list">
              {certifications.map((cert) => (
                <div key={cert.title} className="cert-row">
                  <div>
                    <div className="cert-title">{cert.title}</div>
                    <div className="cert-issuer">{cert.issuer}</div>
                  </div>
                  <span className="cert-year">{cert.year}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
