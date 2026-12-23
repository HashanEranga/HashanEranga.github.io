import type { Metadata } from "next";
import Link from "next/link";
import AgentFlow from "@/components/AgentFlow";
import SetupChart from "@/components/SetupChart";
import { Contact, JsonLd } from "@/components/Shell";
import TraceExplorer from "@/components/TraceExplorer";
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

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="hero wrap">
        <h1>Hashan Eranga builds AI agents and measures whether they work.</h1>
        <div>
          <p className="lede">
            I am a Senior Software Engineer in Colombo, Sri Lanka. I build LLM applications, RAG pipelines, and
            agents that run in production in enterprise healthcare software.
          </p>
          <p className="actions">
            <a className="button" href="#contact">Contact me</a>
            <a href={site.github} rel="me">GitHub</a>
            <a href={site.linkedin} rel="me">LinkedIn</a>
          </p>
        </div>
      </section>

      <section className="wrap" aria-labelledby="trace-title">
        <h2 id="trace-title" className="trace-title">Pick a question. See which method gets it right.</h2>
        <TraceExplorer />
      </section>

      <section className="wrap block duo" aria-labelledby="result-title">
        <div>
          <h2 id="result-title">A small model with documents beat GPT‑4.1 without them</h2>
          <p>
            I ran 10 setups over 100 held-out questions and had an independent LLM judge score all 1,000 answers.
            Retrieval lifted Llama 3.1 8B from 1.93 to 3.97, and cut safety flags from 26% to 5%.
          </p>
          <p>
            The logs also show what to fix next: the exact section reached the model on only 32 of 100 questions.
          </p>
          <p><Link href={`/projects/${caseStudies[0].slug}/`}>Read the full method and results</Link></p>
        </div>
        <SetupChart />
      </section>

      <section className="wrap block" aria-labelledby="flow-title">
        <h2 id="flow-title">I let code decide and agents explain</h2>
        <p className="lede">
          This is my design for Tickmark, which helps auditors find risky journal entries. Agents work only where
          judgement and language help. Select a step to see why.
        </p>
        <AgentFlow />
        <p><Link href="/projects/tickmark-audit-journal-entry-review/">Read the Tickmark design</Link></p>
      </section>

      <section className="wrap block production" aria-labelledby="prod-title">
        <h2 id="prod-title">In production at Cloud Solutions International</h2>
        <ul>
          <li><h3>Clinical notes</h3><p>Co-developed an LLM-based generator that drafts patient progress notes.</p></li>
          <li><h3>Agents</h3><p>Semantic Kernel agents in .NET, with tool calling and internal services exposed through MCP.</p></li>
          <li><h3>Retrieval</h3><p>RAG over internal documents, from ingestion and chunking to vector search.</p></li>
          <li><h3>Model choice</h3><p>One layer over OpenAI, Azure OpenAI, and local models, so teams can switch on cost, speed, or quality.</p></li>
        </ul>
        <p><Link href="/about/">See my experience, skills, and education</Link></p>
      </section>

      <section id="work" className="wrap block">
        <h2>All projects</h2>
        <ul className="work">
          {caseStudies.map((project) => (
            <li key={project.slug}>
              <h3><Link href={`/projects/${project.slug}/`}>{project.name}</Link></h3>
              <div>
                <p>{project.summary}</p>
                <p className="meta">{project.stack.join(", ")}</p>
              </div>
              <p className="meta year">{project.year}{project.status && <span>{project.status}</span>}</p>
            </li>
          ))}
        </ul>

        <h3 className="sub">More on GitHub</h3>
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
