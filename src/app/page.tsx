import type { Metadata } from "next";
import Link from "next/link";
import ProjectArt from "@/components/ProjectArt";
import { Contact, JsonLd } from "@/components/Shell";
import VectorField from "@/components/VectorField";
import { caseStudies, otherProjects } from "@/data/projects";
import { site } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    firstName: "Hashan",
    lastName: "Eranga",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_GB",
    images: [{ url: "/images/og.png", width: 1200, height: 630, alt: "Hashan Eranga, AI engineer and senior software engineer" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: `${site.url}/`, name: site.name, inLanguage: "en" },
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#page`,
      url: `${site.url}/`,
      name: site.title,
      isPartOf: { "@id": `${site.url}/#website` },
      mainEntity: { "@id": `${site.url}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      url: `${site.url}/`,
      image: `${site.url}/images/hashan-eranga.jpg`,
      description: site.description,
      jobTitle: "Senior Software Engineer",
      worksFor: { "@type": "Organization", name: "Cloud Solutions International" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "University of Peradeniya" },
      address: { "@type": "PostalAddress", addressLocality: "Colombo", addressCountry: "LK" },
      knowsAbout: ["Large language models", "Retrieval-augmented generation", "AI agents", "LLM evaluation", "Machine learning", "Semantic Kernel", ".NET", "Kubernetes"],
      sameAs: [site.github, site.linkedin],
    },
  ],
};

const production = [
  { name: "Clinical notes", text: "An LLM-based generator that drafts patient progress notes. I co-developed it with my team." },
  { name: "Agents", text: "Semantic Kernel agents in .NET, with tool calling and internal services exposed through MCP." },
  { name: "Retrieval", text: "RAG over internal documents, from ingestion and chunking to vector search." },
  { name: "Model choice", text: "One layer over OpenAI, Azure OpenAI, and local models, so teams can switch on cost, speed, or quality." },
];

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="hero">
        <VectorField />
        <div className="hero-text wrap">
          {/* Static export serves this file as is, so next/image adds nothing here. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="portrait" src="/images/hashan-eranga.webp" alt="Hashan Eranga" width={460} height={460} fetchPriority="high" />
          <h1><span className="name">Hashan Eranga</span> <span className="claim">builds AI agents and measures whether they work.</span></h1>
          <div>
            <p>
              I am a Senior Software Engineer in Colombo, Sri Lanka. My LLM applications, RAG pipelines, and agents run
              in production in enterprise healthcare software.
            </p>
            <p className="actions">
              <a className="button" href="#contact">Contact me</a>
              <a href={site.github} rel="me">GitHub</a>
              <a href={site.linkedin} rel="me">LinkedIn</a>
            </p>
          </div>
        </div>
      </section>

      <section id="work" className="work" aria-label="Projects">
        {caseStudies.map((project, index) => (
          <article key={project.slug} className="panel" data-tone={index + 1}>
            <div>
              <h2><Link href={`/projects/${project.slug}/`}>{project.name.replace("-", "\u2011")}</Link></h2>
              <p>{project.summary}</p>
              <p className="stack">{project.stack.join(", ")}</p>
              <p className="stack">{project.year}{project.status && `, ${project.status.toLowerCase()}`}</p>
            </div>
            <ProjectArt slug={project.slug} />
          </article>
        ))}
      </section>

      <section className="wrap block" aria-labelledby="prod-title">
        <h2 id="prod-title">In production at Cloud Solutions International</h2>
        <ul className="rows">
          {production.map((item) => <li key={item.name}><h3>{item.name}</h3><p>{item.text}</p></li>)}
        </ul>
        <p><Link href="/about/">See my experience, skills, and education</Link></p>
      </section>

      <section className="wrap block" aria-labelledby="more-title">
        <h2 id="more-title">More on GitHub</h2>
        <ul className="more">
          {otherProjects.map((project) => (
            <li key={project.name}>
              <a href={project.url}>{project.name}</a>
              <p>{project.text}</p>
              <p className="meta">{project.stack}, {project.year}</p>
            </li>
          ))}
        </ul>
      </section>

      <Contact />
    </>
  );
}
