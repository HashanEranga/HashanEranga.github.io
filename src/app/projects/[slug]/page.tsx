import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AgentFlow from "@/components/AgentFlow";
import ProjectArt from "@/components/ProjectArt";
import SetupChart from "@/components/SetupChart";
import { JsonLd } from "@/components/Shell";
import TraceExplorer from "@/components/TraceExplorer";
import { caseStudies, type Table } from "@/data/projects";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = caseStudies.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.heading,
    description: project.description,
    alternates: { canonical: `/projects/${slug}/` },
    openGraph: {
      type: "article",
      url: `/projects/${slug}/`,
      siteName: site.name,
      title: project.heading,
      description: project.description,
      locale: "en_GB",
      images: [{ url: "/images/og.png", width: 1200, height: 630, alt: "Hashan Eranga, AI engineer and senior software engineer" }],
    },
  };
}

function DataTable({ table }: { table: Table }) {
  return (
    <div className="table-scroll" tabIndex={0} role="region" aria-label={table.caption}>
      <table>
        <caption>{table.caption}</caption>
        <thead><tr>{table.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
        <tbody>
          {table.rows.map((row, index) => (
            <tr key={row[0]} className={index === table.highlight ? "best" : undefined}>
              {row.map((cell, column) => column === 0 ? <th key={column} scope="row">{cell}</th> : <td key={column}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = caseStudies.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const project = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];
  const url = `${site.url}/projects/${slug}/`;

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "TechArticle",
              headline: project.heading,
              description: project.description,
              url,
              mainEntityOfPage: url,
              image: `${site.url}/images/og.png`,
              keywords: project.stack.join(", "),
              inLanguage: "en",
              author: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, url: `${site.url}/` },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
                { "@type": "ListItem", position: 2, name: project.name, item: url },
              ],
            },
          ],
        }}
      />
      <header className="panel case-head" data-tone={index + 1}>
        <div>
          <h1>{project.heading.replace("-", "\u2011")}</h1>
          <p>{project.summary}</p>
        </div>
        <ProjectArt slug={slug} />
      </header>
      {slug === "rag-vs-fine-tuning-vs-prompting" && (
        <section className="wrap demo" aria-labelledby="demo-title">
          <h2 id="demo-title">Pick a question. See which method gets it right.</h2>
          <TraceExplorer />
          <SetupChart />
        </section>
      )}
      {slug === "tickmark-audit-journal-entry-review" && (
        <section className="wrap demo" aria-labelledby="demo-title">
          <h2 id="demo-title">Code decides and agents explain</h2>
          <p>Agents work only where judgement and language help. Select a step to see why.</p>
          <AgentFlow />
        </section>
      )}
      <div className="wrap case">
      <aside>
        <dl>
          <div><dt>Year</dt><dd>{project.year}</dd></div>
          {project.status && <div><dt>Status</dt><dd>{project.status}</dd></div>}
          <div><dt>Built with</dt><dd>{project.stack.join(", ")}</dd></div>
          {project.repos.length > 0 && (
            <div><dt>Source</dt>{project.repos.map((repo) => <dd key={repo.url}><a href={repo.url}>{repo.label}</a></dd>)}</div>
          )}
        </dl>
      </aside>
      <div className="prose">
        {project.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.text?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.list && <ul>{section.list.map((item) => <li key={item}>{item}</li>)}</ul>}
            {section.table && <DataTable table={section.table} />}
          </section>
        ))}
        <p className="next">Next: <Link href={`/projects/${next.slug}/`}>{next.name}</Link></p>
      </div>
      </div>
    </article>
  );
}
