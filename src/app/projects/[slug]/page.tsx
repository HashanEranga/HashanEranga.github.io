import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { profile, projects, publications } from "@/data/cv";
import { SubpageHeader } from "@/components/SubpageHeader";
import {
  IconArrowUpRight,
  IconBookOpen,
  IconGithub,
} from "@/components/Icons";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);
  if (!project) return {};

  const description = `${project.title} (${project.year}) — ${project.bullets.join(" ")} Built with ${project.stack.join(", ")}.`;

  return {
    title: project.title,
    description,
    keywords: [
      project.title,
      project.categoryLabel,
      ...project.stack,
      profile.name,
      "AI Engineer Portfolio",
    ],
    alternates: {
      canonical: `/projects/${project.id}/`,
    },
    openGraph: {
      type: "article",
      url: `${profile.website}/projects/${project.id}/`,
      title: `${project.title} | ${profile.name}`,
      description,
      images: [{ url: profile.ogImage, width: 1200, height: 630 }],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);

  if (!project) {
    notFound();
  }

  const linkedPapers = project.relatedPublicationIds
    ? publications.filter((p) => project.relatedPublicationIds?.includes(p.id))
    : [];

  const relatedProjects = projects
    .filter((p) => p.id !== project.id && p.category === project.category)
    .slice(0, 2);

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
            name: "Projects",
            item: `${profile.website}/#projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.shortTitle,
            item: `${profile.website}/projects/${project.id}/`,
          },
        ],
      },
      {
        "@type": "SoftwareSourceCode",
        name: project.title,
        description: project.bullets.join(" "),
        dateCreated: project.year,
        programmingLanguage: project.stack,
        url: `${profile.website}/projects/${project.id}/`,
        ...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
        author: {
          "@type": "Person",
          name: profile.name,
          url: `${profile.website}/`,
        },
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
              <Link href="/#projects">Projects</Link>
              <span aria-hidden="true">/</span>
              <span>{project.shortTitle}</span>
            </nav>

            <article className="detail-card">
              <div className="pub-meta-row">
                <div className="pub-badges">
                  <span
                    className={`badge ${
                      project.category === "genai"
                        ? "badge-emerald"
                        : "badge-amber"
                    }`}
                  >
                    {project.categoryLabel}
                  </span>
                  <time dateTime={project.year} className="badge badge-neutral">
                    {project.year}
                  </time>
                  {project.status && (
                    <span className="badge badge-neutral">{project.status}</span>
                  )}
                </div>

                {project.repoUrl && project.repoName && (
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
                )}
              </div>

              <h1 className="detail-title">{project.title}</h1>

              <div className="tag-list" style={{ marginTop: 18 }}>
                {project.highlights.map((h) => (
                  <span key={h} className="badge badge-emerald">
                    {h}
                  </span>
                ))}
              </div>

              <section style={{ marginTop: 28 }}>
                <h2 className="dossier-key" style={{ margin: 0 }}>
                  CV Specification
                </h2>
                <ul className="exp-bullets" style={{ marginTop: 12 }}>
                  {project.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </section>

              <section style={{ marginTop: 28 }}>
                <h2 className="dossier-key" style={{ margin: "0 0 12px" }}>
                  System Pipeline Architecture
                </h2>
                <div
                  className="pipeline-strip pipeline-strip-wide"
                  style={{ marginTop: 0 }}
                >
                  {project.pipeline.map((stage, idx) => (
                    <div
                      key={`${project.id}-page-${idx}`}
                      className="pipeline-node"
                    >
                      <div className="pipeline-node-title">
                        0{idx + 1} · {stage.label}
                      </div>
                      <div className="pipeline-node-sub">{stage.sublabel}</div>
                    </div>
                  ))}
                </div>
              </section>

              <section style={{ marginTop: 28 }}>
                <h2 className="dossier-key" style={{ margin: 0 }}>
                  Technology Stack
                </h2>
                <div className="tag-list" style={{ marginTop: 12 }}>
                  {project.stack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

              {linkedPapers.length > 0 && (
                <section style={{ marginTop: 30 }}>
                  <h2 className="dossier-key" style={{ margin: "0 0 12px" }}>
                    Peer-Reviewed Publications ({linkedPapers.length})
                  </h2>
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: 10 }}
                  >
                    {linkedPapers.map((paper) => (
                      <Link
                        key={paper.id}
                        href={`/research/${paper.slug}/`}
                        className="contact-item"
                      >
                        <div className="contact-item-left">
                          <IconBookOpen size={16} />
                          <span>
                            <strong>{paper.venueShort}:</strong> {paper.title}
                          </span>
                        </div>
                        <IconArrowUpRight size={15} />
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              <div className="pub-actions" style={{ marginTop: 30 }}>
                {project.repoUrl && project.repoName ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <IconGithub size={16} />
                    <span>View {project.repoName} on GitHub</span>
                    <IconArrowUpRight size={15} />
                  </a>
                ) : (
                  <span className="badge badge-neutral">
                    Private / architecture project — no public repo in CV
                  </span>
                )}
                <Link href="/#projects" className="btn btn-ghost">
                  <span>All Projects</span>
                </Link>
              </div>
            </article>

            {relatedProjects.length > 0 && (
              <section style={{ marginTop: 44 }}>
                <h2 className="dossier-key" style={{ marginBottom: 14 }}>
                  More {project.categoryLabel} Projects
                </h2>
                <div className="projects-grid">
                  {relatedProjects.map((rel) => (
                    <Link
                      key={rel.id}
                      href={`/projects/${rel.id}/`}
                      className="project-card"
                    >
                      <div className="project-top">
                        <span className="badge badge-neutral">
                          {rel.categoryLabel}
                        </span>
                        <span className="project-year">{rel.year}</span>
                      </div>
                      <h3 className="project-title">{rel.title}</h3>
                      <p
                        className="muted-copy"
                        style={{ margin: "10px 0 0", fontSize: 15 }}
                      >
                        {rel.bullets[0]}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
