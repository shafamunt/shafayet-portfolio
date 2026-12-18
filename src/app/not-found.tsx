import Link from "next/link";

export default function NotFound() {
  return (
    <main className="landing-page">
      <h1 className="sr-only">Page not found</h1>
      <div className="landing-copy">
        <p>This page doesn&apos;t exist.</p>
        <p>
          <Link className="inline-link" href="/">
            Back home
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
