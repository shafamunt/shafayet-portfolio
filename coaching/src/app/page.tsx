import { AuroraGlow } from "@/components/aurora-glow";
import { BookingCta } from "@/components/booking-cta";
import { coaching } from "@/lib/content";

export default function HomePage() {
  return (
    <main className="coaching-page">
      <AuroraGlow />
      <h1 className="sr-only">{coaching.title}</h1>
      <div className="coaching-copy">
        <p>{coaching.paragraphs.credentials}</p>
        <p>{coaching.paragraphs.offer}</p>
        <p>{coaching.paragraphs.scope}</p>
        <p>
          If you&apos;re interested in coaching, <BookingCta /> to discuss your goals and how I can
          best support you.
        </p>
        <p className="coaching-signature">
          <a
            className="linkedin-link"
            href={coaching.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${coaching.name} on LinkedIn (opens in a new tab)`}
          >
            <span>- {coaching.shortName}</span>
            <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
              <path
                fill="currentColor"
                d="M20.447 0H3.553C1.59 0 0 1.59 0 3.553v16.894C0 22.41 1.59 24 3.553 24h16.894C22.41 24 24 22.41 24 20.447V3.553C24 1.59 22.41 0 20.447 0zM7.119 20.452H3.555V9h3.564v11.452zM5.337 7.433a2.064 2.064 0 1 1 0-4.128 2.064 2.064 0 0 1 0 4.128zm15.11 13.019h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286z"
              />
            </svg>
          </a>
        </p>
      </div>
    </main>
  );
}
