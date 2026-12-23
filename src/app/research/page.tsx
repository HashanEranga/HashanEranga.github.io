import type { Metadata } from "next";
import Link from "next/link";
import { education, profile, publications } from "@/data/cv";
import { SubpageHeader } from "@/components/SubpageHeader";
import {
  IconArrowUpRight,
  IconBookOpen,
  IconGraduation,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Research & Publications",
  description:
    "Peer-reviewed machine learning journal and conference publications co-authored by Hashan Eranga (H. E. Perera / A. L. H. E. Perera) in Nutrition & Food Science (Emerald), BIIRC 2025, and iPURSE 2025, plus ongoing MSc AI clinical agent research.",
  alternates: {
    canonical: "/research/",
  },
  openGraph: {
    title: `Research & Publications | ${profile.name}`,
    description:
      "Peer-reviewed ML research in Nutrition & Food Science (Emerald), BIIRC 2025, and iPURSE 2025, and ongoing MSc Artificial Intelligence research.",
    url: `${profile.website}/research/`,
    images: [{ url: profile.ogImage, width: 1200, height: 630 }],
  },
};

export default function ResearchIndexPage() {
  const msc = education.find((e) => e.id === "msc-ai");

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: profile.name,
        item: `${profile.website}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Research & Publications",
        item: `${profile.website}/research/`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <div className="page-backdrop" aria-hidden="true" />
      <div className="site-wrapper">
        <SubpageHeader />

        <main id="main-content" className="subpage-main">
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Portfolio</Link>
              <span aria-hidden="true">/</span>
              <span>Research &amp; Publications</span>
            </nav>

            <header style={{ marginBottom: 40 }}>
              <span className="eyebrow eyebrow-amber">
                <IconBookOpen size={15} />
                <span>Peer-Reviewed Publications &amp; Postgraduate Research</span>
              </span>
              <h1 className="detail-title">Research &amp; Publications</h1>
              <p className="section-lead">
                Published machine learning research co-authored by{" "}
                <strong>{profile.name}</strong> (H. E. Perera / A. L. H. E.
                Perera) in <em>Nutrition &amp; Food Science</em> (Emerald),
                BIIRC 2025, and iPURSE 2025.
              </p>
              <div className="hero-actions" style={{ marginTop: 22 }}>
                <a
                  href={profile.researchGate}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <span>ResearchGate Profile</span>
                  <IconArrowUpRight size={15} />
                </a>
                <Link href="/projects/predictgl/" className="btn btn-ghost">
                  <span>Inspect PredictGL Platform</span>
                  <IconArrowUpRight size={15} />
                </Link>
              </div>
            </header>

            <div className="pub-stack">
              {publications.map((pub) => (
                <article
                  key={pub.id}
                  className={`pub-card ${
                    pub.type === "journal" ? "pub-card-featured" : ""
                  }`}
                >
                  <div className="pub-meta-row">
                    <div className="pub-badges">
                      <span
                        className={`badge ${
                          pub.type === "journal"
                            ? "badge-amber"
                            : "badge-neutral"
                        }`}
                      >
                        {pub.typeLabel}
                      </span>
                      <span className="badge badge-neutral">
                        {pub.venueShort}
                      </span>
                      <span className="badge badge-neutral">
                        {pub.dateLabel}
                      </span>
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

                  <h2 className="pub-title">
                    <Link
                      href={`/research/${pub.slug}/`}
                      className="pub-title-link"
                    >
                      {pub.title}
                    </Link>
                  </h2>

                  <p className="pub-authors">
                    {pub.authorsPrefix}
                    <span className="pub-author-self">{pub.authorHighlight}</span>
                    {pub.authorsSuffix}
                  </p>
                  <p className="pub-venue">{pub.venueFull}</p>
                  <p className="pub-summary">{pub.summary}</p>

                  <div className="pub-metrics-grid">
                    {pub.metrics.map((m) => (
                      <div key={m.label} className="pub-metric-box">
                        <div className="pub-metric-val">{m.value}</div>
                        <div className="pub-metric-label">{m.label}</div>
                        {m.sub && <div className="pub-metric-sub">{m.sub}</div>}
                      </div>
                    ))}
                  </div>

                  <div className="pub-actions">
                    <Link
                      href={`/research/${pub.slug}/`}
                      className="btn btn-sm btn-primary"
                    >
                      <span>Publication Record &amp; BibTeX</span>
                      <IconArrowUpRight size={14} />
                    </Link>
                    {pub.doiUrl && (
                      <a
                        href={pub.doiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-secondary"
                      >
                        <span>Publisher DOI</span>
                        <IconArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {msc && (
              <section className="dissertation-banner" style={{ marginTop: 30 }}>
                <div>
                  <span className="eyebrow">
                    <IconGraduation size={15} />
                    <span>Ongoing MSc Dissertation · {msc.institution}</span>
                  </span>
                  <h2>
                    LoRA Fine-Tuning &amp; Runtime Monitoring for Clinical AI
                    Agents
                  </h2>
                  <p>
                    {msc.bullets?.[0]}. {msc.bullets?.[1]} ({msc.period},{" "}
                    {msc.location}).
                  </p>
                </div>
                <Link href="/#credentials" className="btn btn-sm btn-secondary">
                  <span>Full Credentials</span>
                  <IconArrowUpRight size={14} />
                </Link>
              </section>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
