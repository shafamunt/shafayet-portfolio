import { z } from "zod";

/**
 * Writing posts are the long-form / personal surface — separate from project
 * case studies. Same MDX + Zod pattern as `src/lib/content`, so a future CMS
 * swap only needs a new loader.
 */

export const writingCategorySchema = z.enum([
  "Embedded",
  "Firmware",
  "Automotive",
  "Build notes",
  "Lab life",
]);

export type WritingCategory = z.infer<typeof writingCategorySchema>;

export const WRITING_CATEGORIES = writingCategorySchema.options;

/** YAML often parses bare `2026-11-18` as a Date — normalize to YYYY-MM-DD. */
const writingDateSchema = z.preprocess((value) => {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string") return value.trim();
  return value;
}, z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "use YYYY-MM-DD"));

export const writingFrontmatterSchema = z.object({
  title: z.string().min(1),
  /** Card + meta description. One or two sentences. */
  summary: z.string().min(1),
  /** ISO date `YYYY-MM-DD` (quoted or bare YAML dates both work). */
  date: writingDateSchema,
  /** Primary category for filters. */
  category: writingCategorySchema,
  /** Extra chips on the card. Keep short. */
  tags: z.array(z.string()).default([]),
  /** Featured posts pin to the top of the writing index. */
  featured: z.boolean().default(false),
  /**
   * Optional external artifact (PDF, Notion, Google Doc). When set, the card
   * can offer “Open PDF” alongside the MDX post — mirrors Skylar’s PDF posts
   * without forcing every entry to be an embed.
   */
  artifact: z
    .object({
      label: z.string().min(1),
      href: z
        .string()
        .refine(
          (value) => value.startsWith("/") || URL.canParse(value),
          "must be an absolute URL or a path starting with /",
        ),
    })
    .optional(),
  draft: z.boolean().default(false),
});

export type WritingFrontmatter = z.infer<typeof writingFrontmatterSchema>;

export type WritingPost = WritingFrontmatter & {
  slug: string;
  body: string;
};

/** Human date for cards and post headers. Safe for client components. */
export function formatWritingDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
