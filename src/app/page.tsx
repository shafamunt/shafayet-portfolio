import { AuroraGlow } from "@/components/aurora-glow";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <main className="landing-page">
      <AuroraGlow />
      <h1 className="sr-only">{site.headline}</h1>
      <div className="landing-copy">
        <p>
          I&apos;m a Computer Engineering student at the University of Michigan. I&apos;ve shipped a
          school platform now in production, and I&apos;m incoming to Ford Systems and Core
          Architecture for Summer 2027, with MDP hardware-in-the-loop work alongside that.
        </p>
        <p>
          I&apos;m looking for a Summer 2028 internship in embedded systems, firmware, or automotive
          software - anywhere that software has to meet silicon.
        </p>
        <p>
          Happy to walk through what I&apos;ve built, what I&apos;m learning next, and where I want to
          grow.{" "}
          <a className="inline-link" href={`mailto:${site.email}`}>
            Email me
          </a>
          ,{" "}
          <a className="inline-link" href={site.resumePath} target="_blank" rel="noreferrer noopener">
            read my resume
          </a>
          , or find me on LinkedIn.
        </p>
        <p className="landing-signature">
          <a
            className="linkedin-link"
            href="https://www.linkedin.com/in/shafayetmuntasir"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Shafayet Muntasir on LinkedIn (opens in a new tab)"
          >
            <span>- Shafayet</span>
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
