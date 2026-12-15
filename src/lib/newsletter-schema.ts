import { z } from "zod";

/**
 * Shared by the Writing newsletter form and `/api/newsletter`.
 * Demo mode accepts the same shape so the UI can ship before a provider.
 */
export const newsletterSchema = z.object({
  email: z.email("That does not look like an email address"),
  /**
   * Honeypot. Hidden from humans; bots fill it. Route returns a fake success
   * when present so we do not teach scrapers which field failed.
   */
  company: z.string().optional(),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;
