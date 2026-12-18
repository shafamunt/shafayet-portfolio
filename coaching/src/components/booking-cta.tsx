"use client";

import { useEffect, useRef, useState } from "react";

import { coaching } from "@/lib/content";

type CalApi = ((...args: unknown[]) => void) & {
  ns?: Record<string, (...args: unknown[]) => void>;
  loaded?: boolean;
  q?: unknown[];
};

declare global {
  interface Window {
    Cal?: CalApi;
  }
}

function loadCal(embedJsUrl = "https://app.cal.com/embed/embed.js") {
  const w = window;
  const doc = w.document;
  w.Cal =
    w.Cal ||
    (function (...args: unknown[]) {
      const cal = w.Cal!;
      const push = (fn: CalApi, queued: unknown) => {
        fn.q = fn.q || [];
        fn.q.push(queued);
      };
      if (!cal.loaded) {
        cal.ns = {};
        cal.q = cal.q || [];
        const script = doc.createElement("script");
        script.src = embedJsUrl;
        doc.head.appendChild(script);
        cal.loaded = true;
      }
      if (args[0] === "init") {
        const namespace = args[1];
        if (typeof namespace === "string") {
          const namespaced = function (...inner: unknown[]) {
            push(namespaced as CalApi, inner);
          } as CalApi;
          namespaced.q = namespaced.q || [];
          cal.ns![namespace] = cal.ns![namespace] || namespaced;
          push(cal.ns![namespace], args);
          push(cal, ["initNamespace", namespace]);
          return;
        }
      }
      push(cal, args);
    } as CalApi);

  return w.Cal;
}

function CalInline({ calLink }: { calLink: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const booted = useRef(false);

  useEffect(() => {
    const cal = loadCal();
    if (!cal || booted.current || !hostRef.current) return;
    booted.current = true;
    cal("init", "coaching-call", { origin: "https://cal.com" });
    cal.ns?.["coaching-call"]?.("inline", {
      elementOrSelector: hostRef.current,
      calLink,
      config: { theme: "dark", layout: "month_view" },
    });
  }, [calLink]);

  return <div ref={hostRef} className="booking-embed" />;
}

export function BookingCta({
  label = "Book a free intro call",
  variant = "primary",
}: {
  label?: string;
  variant?: "primary" | "ghost";
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const hasCal = Boolean(coaching.calLink);
  const mailto = `mailto:${coaching.email}?subject=${encodeURIComponent(
    "Intro call — Cold Apply coaching",
  )}&body=${encodeURIComponent(
    "Hi Shafayet,\n\nI'd like to book a free 15-minute intro call about internship coaching.\n\nA bit about me:\n-\n\nThanks!",
  )}`;

  useEffect(() => {
    if (open) dialogRef.current?.showModal();
  }, [open]);

  const className = variant === "primary" ? "btn btn-primary" : "btn btn-ghost";

  if (!hasCal) {
    return (
      <a className={className} href={mailto}>
        {label}
      </a>
    );
  }

  return (
    <>
      <button type="button" className={className} aria-haspopup="dialog" onClick={() => setOpen(true)}>
        {label}
      </button>
      {open && (
        <dialog
          ref={dialogRef}
          className="booking-dialog"
          aria-labelledby="booking-title"
          onClose={() => setOpen(false)}
        >
          <div className="booking-header">
            <h2 id="booking-title">Book a free 15-minute intro call</h2>
            <button type="button" className="booking-close" onClick={() => dialogRef.current?.close()}>
              Close
            </button>
          </div>
          <p className="booking-fallback">
            Having trouble?{" "}
            <a href={`https://cal.com/${coaching.calLink}`} target="_blank" rel="noopener noreferrer">
              Open on Cal.com (new tab)
            </a>
          </p>
          <CalInline calLink={coaching.calLink} />
        </dialog>
      )}
    </>
  );
}
