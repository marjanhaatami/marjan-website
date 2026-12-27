import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="page-hero-main">
        <p className="kicker mono">Not found</p>
        <h1>This page doesn&apos;t exist</h1>
        <p className="lead">It may have moved. <Link className="text-link" href="/#archive">See all projects</Link></p>
      </div>
    </section>
  );
}
