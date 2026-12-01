import Link from "next/link";

export default function PageNotFound() {
  return (
    <section className="content-section page-not-found">
      <p className="eyebrow-label">404</p>
      <h1 className="section-heading__title">This page wandered off</h1>
      <Link href="/" className="outline-button">
        Back home
      </Link>
    </section>
  );
}
