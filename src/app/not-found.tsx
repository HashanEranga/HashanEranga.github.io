import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap missing">
      <h1>This page does not exist</h1>
      <p className="lede">The link may be old. <Link href="/">Go to the home page</Link>.</p>
    </section>
  );
}
