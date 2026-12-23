import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-shell">
      <div className="not-found-card">
        <p className="eyebrow">404 · Route Not Found</p>
        <h1>This page is outside the dossier.</h1>
        <p className="muted-copy">
          Return to the portfolio overview to explore Hashan Eranga&apos;s AI engineering
          experience, projects, and peer-reviewed publications.
        </p>
        <Link href="/" className="btn btn-primary">
          Back to Portfolio
        </Link>
      </div>
    </main>
  );
}
