import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/Shell";
import { caseStudies, otherProjects } from "@/data/projects";
import { certifications, education, experience, site, skills } from "@/data/site";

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

const triad = [
  { method: "Prompted", note: "no documents", score: 1.93 },
  { method: "Fine-tuned", note: "LoRA", score: 2.53 },
  { method: "RAG", note: "with documents", score: 3.97 },
];

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="hero wrap">
        <div>
          <h1>Hashan Eranga builds AI agents and measures whether they work.</h1>
          <p className="lede">
            I am a Senior Software Engineer in Colombo, Sri Lanka. I build LLM applications, RAG pipelines, and
            agents for enterprise healthcare software, with 5 years of experience in software engineering and
            applied AI.
          </p>
          <p className="actions">
            <a className="button" href="#contact">Contact me</a>
            <a href={site.github} rel="me">GitHub</a>
            <a href={site.linkedin} rel="me">LinkedIn</a>
          </p>
        </div>

        <figure className="chart">
          <figcaption>
            <strong>Same model, three methods</strong>
            <span>Llama 3.1 8B answering 100 hospital questions. Average judge score out of 5.</span>
          </figcaption>
          <dl>
            {triad.map((row) => (
              <div key={row.method} className={row.method === "RAG" ? "bar best" : "bar"}>
                <dt>{row.method} <span>{row.note}</span></dt>
                <dd>
                  <i style={{ width: `${(row.score / 5) * 100}%` }} aria-hidden="true" />
                  <b>{row.score.toFixed(2)}</b>
                </dd>
              </div>
            ))}
          </dl>
          <Link href={`/projects/${caseStudies[0].slug}/`}>Read how I tested it</Link>
        </figure>
      </section>

      <section id="work" className="wrap block">
        <h2>Selected work</h2>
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

      <section id="experience" className="wrap block">
        <h2>Experience</h2>
        <ol className="jobs">
          {experience.map((job) => (
            <li key={`${job.title}-${job.start}`}>
              <p className="meta">{job.start} to {job.end}</p>
              <div>
                <h3>{job.title}</h3>
                <p className="org">{job.company}, {job.place}</p>
                <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="skills" className="wrap block">
        <h2>Skills</h2>
        <dl className="skills">
          {skills.map((skill) => (
            <div key={skill.area}><dt>{skill.area}</dt><dd>{skill.items}</dd></div>
          ))}
        </dl>
      </section>

      <section id="education" className="wrap block split">
        <div>
          <h2>Education</h2>
          {education.map((item) => (
            <div key={item.title} className="study">
              <h3>{item.title}</h3>
              <p className="org">{item.school}, {item.when}</p>
              <p>{item.note}</p>
            </div>
          ))}
        </div>
        <div>
          <h2>Certifications</h2>
          <ul className="certs">
            {certifications.map((cert) => (
              <li key={cert.name}><strong>{cert.name}</strong><span className="meta">{cert.issuer}, {cert.year}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="wrap">
          {/* Static export serves this file as is, so next/image adds nothing here. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hashan-eranga.webp" alt="Portrait of Hashan Eranga" width={480} height={480} loading="lazy" />
          <div>
            <h2>Talk to me about AI engineering</h2>
            <p>I am open to AI engineering roles, collaborations, and teaching.</p>
            <ul>
              {site.email && <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
              <li><a href={`tel:${site.phone.replace(/ /g, "")}`}>{site.phone}</a></li>
              <li><a href={site.linkedin} rel="me">linkedin.com/in/hashaneranga</a></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
