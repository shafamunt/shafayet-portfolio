import { BookingCta } from "@/components/booking-cta";
import { Reveal } from "@/components/reveal";
import { SignalField } from "@/components/signal-field";
import { coaching } from "@/lib/content";

export default function HomePage() {
  return (
    <main className="page">
      <SignalField />
      <div className="page-veil" aria-hidden />

      <section className="hero" aria-labelledby="hero-heading">
        <Reveal delay={40}>
          <p className="brand">
            <span className="brand-mark">{coaching.brand}</span>
            <span className="brand-domain">{coaching.domainLabel}</span>
          </p>
        </Reveal>

        <Reveal delay={120}>
          <h1 id="hero-heading" className="headline">
            {coaching.headline}
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="subhead">{coaching.subhead}</p>
        </Reveal>

        <Reveal delay={300}>
          <div className="cta-row">
            <BookingCta />
            <a className="btn btn-ghost" href={coaching.portfolio} target="_blank" rel="noopener noreferrer">
              See portfolio
            </a>
          </div>
        </Reveal>

        <Reveal delay={400}>
          <ul className="proof" aria-label="Credentials">
            {coaching.proof.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="detail" aria-labelledby="offer-heading">
        <Reveal delay={80}>
          <h2 id="offer-heading" className="detail-title">
            How it works
          </h2>
          <p className="detail-offer">{coaching.offer}</p>
        </Reveal>

        <Reveal delay={160}>
          <ul className="focus-list">
            {coaching.focus.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={240}>
          <div className="detail-footer">
            <BookingCta label="Talk through fit" variant="ghost" />
            <a
              className="signature"
              href={coaching.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${coaching.name} on LinkedIn`}
            >
              — {coaching.shortName}
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
