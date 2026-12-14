"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { site } from "@/lib/site";

/**
 * Skylar-style skim-then-expand intro: one-line positioning first,
 * longer personal framing behind a toggle.
 */
export function WritingIntro() {
  const [open, setOpen] = useState(false);

  return (
    <div className="max-w-2xl">
      <p className="text-lead text-muted">{site.writing.intro}</p>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="space-y-4 pt-5 text-[1.0625rem] leading-relaxed text-muted">
              {site.writing.introMore.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="mt-5 inline-flex items-center gap-1.5 font-mono text-[0.6875rem] uppercase tracking-widest text-subtle transition-colors hover:text-foreground"
      >
        {open ? "Show less" : "Show more"}
        <ChevronDown
          className={`size-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
    </div>
  );
}
