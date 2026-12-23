import Link from "next/link";
import { site } from "@/data/site";

export function Header() {
  return (
    <header className="site-header wrap">
      <Link href="/" className="brand">Hashan Eranga</Link>
      <nav aria-label="Main">
        <Link href="/#work">Work</Link>
        <Link href="/#experience">Experience</Link>
        <Link href="/#skills">Skills</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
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
