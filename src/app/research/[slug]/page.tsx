import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { profile, publications } from "@/data/cv";
import { SubpageHeader } from "@/components/SubpageHeader";
import { IconArrowUpRight, IconBookOpen } from "@/components/Icons";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return publications.map((pub) => ({ slug: pub.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pub = publications.find((p) => p.slug === slug);
  if (!pub) return {};

  const scholarMeta: Record<string, string | string[]> = {
    citation_title: pub.title,
    citation_author: pub.authorsList,
    citation_publication_date: pub.publicationDateIso,
    ...(pub.type === "journal"
      ? { citation_journal_title: pub.venueTitle }
      : { citation_conference_title: pub.venueTitle }),
    ...(pub.publisher ? { citation_publisher: pub.publisher } : {}),
    ...(pub.volume ? { citation_volume: pub.volume } : {}),
    ...(pub.issue ? { citation_issue: pub.issue } : {}),
    ...(pub.firstPage ? { citation_firstpage: pub.firstPage } : {}),
    ...(pub.lastPage ? { citation_lastpage: pub.lastPage } : {}),
    ...(pub.doi ? { citation_doi: pub.doi } : {}),
  };

  return {
    title: `${pub.title} (${pub.venueShort})`,
    description: `${pub.citationText} ${pub.summary}`,
    alternates: {
      canonical: `/research/${pub.slug}/`,
    },
    openGraph: {
      type: "article",
      url: `${profile.website}/research/${pub.slug}/`,
      title: pub.title,
      description: pub.summary,
      publishedTime: pub.year,
      authors: pub.authorsList,
      images: [{ url: profile.ogImage, width: 1200, height: 630 }],
    },
    other: scholarMeta,
  };
}

export default async function PublicationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const pub = publications.find((p) => p.slug === slug);

  if (!pub) {
    notFound();
  }

  const otherPublications = publications.filter((p) => p.slug !== pub.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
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
          {
            "@type": "ListItem",
            position: 3,
            name: pub.venueShort,
            item: `${profile.website}/research/${pub.slug}/`,
          },
        ],
      },
      {
        "@type": "ScholarlyArticle",
        headline: pub.title,
        name: pub.title,
        description: pub.summary,
        datePublished: pub.year,
        inLanguage: "en",
        url: `${profile.website}/research/${pub.slug}/`,
        isPartOf: {
          "@type": "PublicationVolume",
          name: pub.venueFull,
        },
        ...(pub.doiUrl ? { sameAs: pub.doiUrl, identifier: pub.doi } : {}),
        author: pub.authorsList.map((name) =>
          name.includes("Perera")
            ? {
                "@type": "Person",
                name: profile.name,
                alternateName: name,
                url: `${profile.website}/`,
              }
            : { "@type": "Person", name }
        ),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="page-backdrop" aria-hidden="true" />
      <div className="site-wrapper">
        <SubpageHeader />

        <main id="main-content" className="subpage-main">
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Portfolio</Link>
              <span aria-hidden="true">/</span>
              <Link href="/research/">Research &amp; Publications</Link>
              <span aria-hidden="true">/</span>
              <span>{pub.venueShort}</span>
            </nav>

            <article className="detail-card">
              <div className="pub-meta-row">
                <div className="pub-badges">
                  <span
                    className={`badge ${
                      pub.type === "journal" ? "badge-amber" : "badge-emerald"
                    }`}
                  >
                    {pub.typeLabel}
                  </span>
                  <span className="badge badge-neutral">{pub.venueShort}</span>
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

              <h1 className="detail-title">{pub.title}</h1>

              <p className="pub-authors">
                {pub.authorsPrefix}
                <span className="pub-author-self">{pub.authorHighlight}</span>
                {pub.authorsSuffix}
              </p>

              <p className="pub-venue">{pub.venueFull}</p>

              <p className="pub-summary" style={{ marginTop: 22 }}>
                {pub.summary}
              </p>

              <div className="pub-metrics-grid">
                {pub.metrics.map((m) => (
                  <div key={m.label} className="pub-metric-box">
                    <div className="pub-metric-val">{m.value}</div>
                    <div className="pub-metric-label">{m.label}</div>
                    {m.sub && <div className="pub-metric-sub">{m.sub}</div>}
                  </div>
                ))}
              </div>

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

              <section style={{ marginTop: 28 }}>
                <h2 className="dossier-key" style={{ margin: 0 }}>
                  Formatted Citation
                </h2>
                <p className="pub-summary" style={{ marginTop: 10 }}>
                  {pub.citationText}
                </p>
              </section>

              <section style={{ marginTop: 24 }}>
                <h2 className="dossier-key" style={{ margin: 0 }}>
                  BibTeX
                </h2>
                <pre className="bibtex-pre">{pub.bibtex}</pre>
              </section>

              <div className="pub-actions" style={{ marginTop: 28 }}>
                {pub.doiUrl && (
                  <a
                    href={pub.doiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <span>Open DOI Record</span>
                    <IconArrowUpRight size={15} />
                  </a>
                )}
                {pub.relatedProjectId && (
                  <Link
                    href={`/projects/${pub.relatedProjectId}/`}
                    className="btn btn-secondary"
                  >
                    <span>PredictGL Software Platform</span>
                    <IconArrowUpRight size={15} />
                  </Link>
                )}
                <a
                  href={profile.researchGate}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <IconBookOpen size={15} />
                  <span>ResearchGate</span>
                  <IconArrowUpRight size={14} />
                </a>
              </div>
            </article>

            <section style={{ marginTop: 44 }}>
              <h2 className="dossier-key" style={{ marginBottom: 14 }}>
                Related Publications
              </h2>
              <div className="projects-grid">
                {otherPublications.map((other) => (
                  <Link
                    key={other.id}
                    href={`/research/${other.slug}/`}
                    className="project-card"
                  >
                    <div className="project-top">
                      <span className="badge badge-amber">
                        {other.venueShort}
                      </span>
                      <span className="project-year">{other.dateLabel}</span>
                    </div>
                    <h3 className="project-title">{other.title}</h3>
                    <p
                      className="muted-copy"
                      style={{ margin: "10px 0 0", fontSize: 15 }}
                    >
                      {other.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>
    </>
  );
}
