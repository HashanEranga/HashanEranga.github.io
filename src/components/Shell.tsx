import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { site } from "@/data/site";

export function Header() {
  return (
    <header className="site-header wrap">
      <Link href="/" className="brand">Hashan Eranga</Link>
      <nav aria-label="Main">
        <Link href="/#work">Work</Link>
        <Link href="/about/">About</Link>
        <Link href="/#contact">Contact</Link>
        <ThemeToggle />
      </nav>
    </header>
  );
}

export function Contact() {
  return (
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
  );
}

export function Footer() {
  return (
    <footer className="site-footer wrap">
      <p>© 2026 {site.name}, Colombo, Sri Lanka</p>
      <p>
        <a href={site.github} rel="me">GitHub</a>
        <a href={site.linkedin} rel="me">LinkedIn</a>
      </p>
    </footer>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
