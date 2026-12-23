import type { Metadata } from "next";
import { Contact } from "@/components/Shell";
import { certifications, education, experience, site, skills } from "@/data/site";

const title = "About: experience, skills, and education";
const description =
  "Experience, skills, education, and certifications of Hashan Eranga, a Senior Software Engineer in Sri Lanka who works on LLM applications, RAG, and AI agents.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about/" },
  openGraph: {
    type: "profile",
    url: "/about/",
    siteName: site.name,
    title,
    description,
    locale: "en_GB",
    images: [{ url: "/images/og.png", width: 1200, height: 630, alt: "Hashan Eranga, AI engineer and senior software engineer" }],
  },
};

export default function About() {
  return (
    <>
      <section className="wrap about-intro">
        <h1>From enterprise software to applied AI</h1>
        <p className="lede">
          I have 5 years of experience in software engineering and applied AI. I started with .NET and Angular in
          healthcare software, and have worked on data science and machine learning projects since 2021. I am now
          reading for an MSc in Artificial Intelligence.
        </p>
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

      <Contact />
    </>
  );
}
