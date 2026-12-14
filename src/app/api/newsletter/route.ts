import { NextResponse } from "next/server";

import { newsletterSchema } from "@/lib/newsletter-schema";
import { site } from "@/lib/site";

/**
 * Newsletter subscribe endpoint for /writing.
 *
 * Providers, tried in order:
 *   1. BUTTONDOWN_API_KEY  → Buttondown subscribers API
 *   2. Demo / staging      → validate + return `{ ok: true, demo: true }`
 *      (default until a provider is configured)
 *
 * Demo mode lets the Writing UI ship for preview without collecting real
 * addresses. Flip on Buttondown when ready — no form component changes.
 *
 * See .env.example.
 */

export const runtime = "nodejs";

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 8;
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);

  if (!entry || now > entry.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many attempts. Try again in a minute." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 });
  }

  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the email and try again.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const { email, company } = parsed.data;

  // Honeypot tripped — pretend success.
  if (company) return NextResponse.json({ ok: true });

  const apiKey = process.env.BUTTONDOWN_API_KEY?.trim();

  if (apiKey) {
    try {
      const response = await fetch("https://api.buttondown.com/v1/subscribers", {
        method: "POST",
        headers: {
          Authorization: `Token ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email_address: email,
          tags: [site.newsletter.tag],
          referrer_url: `${site.url}/writing`,
        }),
      });

      // 201 created, 200/400 with existing subscriber are both fine UX wins.
      if (response.ok || response.status === 400) {
        return NextResponse.json({ ok: true, provider: "buttondown" });
      }

      const detail = await response.text().catch(() => "");
      console.error("[newsletter] buttondown", response.status, detail);
      return NextResponse.json(
        { error: "Could not subscribe right now. Try again later." },
        { status: 502 },
      );
    } catch (error) {
      console.error("[newsletter] unexpected error:", error);
      return NextResponse.json(
        { error: "Something went wrong. Try again later." },
        { status: 500 },
      );
    }
  }

  // Staging / preview — no provider configured.
  if (process.env.NODE_ENV !== "production") {
    console.info(`[newsletter:demo] would subscribe ${email} to ${site.newsletter.name}`);
  }

  return NextResponse.json({
    ok: true,
    demo: true,
    list: site.newsletter.name,
  });
}
