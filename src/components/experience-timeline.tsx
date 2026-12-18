import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import type { Experience } from "@/lib/resume";
import { cn } from "@/lib/utils";

const MONTHS = [
  "jan",
  "feb",
  "mar",
  "apr",
  "may",
  "jun",
  "jul",
  "aug",
  "sep",
  "oct",
  "nov",
  "dec",
];

/** Turn "May 2027" into a comparable month key; unknown months fall back to year. */
function toMonthKey(value: string): number {
  const text = value.trim().toLowerCase();
  const year = Number(/\d{4}/.exec(text)?.[0] ?? 0);
  const month = MONTHS.findIndex((m) => text.startsWith(m));
  return year * 12 + (month === -1 ? 0 : month);
}

/**
 * Work history as a vertical timeline with a marker rail.
 *
 * `compact` drops the bullets and keeps one line per role — used on the home
 * page, where the full detail belongs on /experience instead.
 */
export function ExperienceTimeline({
  experience,
  compact = false,
  className,
}: {
  experience: Experience[];
  compact?: boolean;
  className?: string;
}) {
  const nowKey = (() => {
    const now = new Date();
    return now.getFullYear() * 12 + now.getMonth();
  })();

  return (
    <Stagger as="ul" className={cn("relative", className)}>
      {/* The rail. Stops short at the bottom so it does not dangle past the
          final marker. */}
      <span
        aria-hidden
        className="absolute bottom-8 left-[7px] top-3 w-px bg-gradient-to-b from-accent/60 via-border to-transparent md:left-[calc(11rem+7px)]"
      />

      {experience.map((job, i) => {
        const current = job.end.toLowerCase() === "present";
        const incoming =
          job.end.toLowerCase() === "incoming" ||
          job.role.toLowerCase().startsWith("incoming");
        // Future roles keep the accent marker even when dates are concrete.
        const upcoming = !current && toMonthKey(job.start) > nowKey;
        const active = current || incoming || upcoming;

        return (
          <StaggerItem
            as="li"
            index={i}
            key={`${job.company}-${job.start}`}
            className={cn("relative pl-8 md:pl-[calc(11rem+2rem)]", i > 0 && "mt-10 md:mt-12")}
          >
            {/* Date rail — above the marker on mobile, beside it on desktop. */}
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-subtle md:absolute md:left-0 md:top-0.5 md:mb-0 md:w-44 md:pr-8 md:text-right">
              {job.start} to {job.end}
            </p>

            {/* Marker */}
            <span
              aria-hidden
              className={cn(
                "absolute left-0 top-1.5 grid size-[15px] place-items-center rounded-full border-2 md:left-[11rem]",
                active
                  ? "border-accent bg-background"
                  : "border-border-strong bg-background",
              )}
            >
              {active && (
                <span className="size-[5px] animate-pulse rounded-full bg-accent" />
              )}
            </span>

            <div
              className={cn(
                "rounded-card border border-border bg-surface/50 p-5 backdrop-blur-sm transition-colors md:p-6",
                "hover:border-border-strong",
              )}
            >
              {/* Dates also live inside the card so a long role title cannot
                  make the rail dates easy to miss on the homepage compact view. */}
              <p className="mb-2 font-mono text-[0.6875rem] uppercase tracking-widest text-subtle">
                {job.start} to {job.end}
              </p>

              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-display text-2xl leading-tight text-foreground">
                  {job.role}
                </h3>
                {current && <Badge variant="accent">Current</Badge>}
                {incoming && !current && <Badge variant="accent">Incoming</Badge>}
              </div>

              <p className="mt-1.5 text-[0.9375rem] text-muted">
                {job.url ? (
                  <a
                    href={job.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-foreground underline decoration-accent decoration-[1.5px] underline-offset-4"
                  >
                    {job.company}
                  </a>
                ) : (
                  <span className="text-foreground">{job.company}</span>
                )}
                {job.location && (
                  <>
                    <span aria-hidden className="mx-2 text-subtle">
                      ·
                    </span>
                    <span className="text-subtle">{job.location}</span>
                  </>
                )}
              </p>

              {!compact && job.points.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                      <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}

              {job.tech && job.tech.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {job.tech.slice(0, compact ? 5 : job.tech.length).map((t) => (
                    <li key={t}>
                      <Badge>{t}</Badge>
                    </li>
                  ))}
                  {compact && job.tech.length > 5 && (
                    <li>
                      <Badge variant="outline">+{job.tech.length - 5}</Badge>
                    </li>
                  )}
                </ul>
              )}
            </div>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
