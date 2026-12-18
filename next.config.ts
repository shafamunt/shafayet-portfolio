import type { NextConfig } from "next";

/** Set STATIC_EXPORT=1 for Cloudflare Pages (same free *.pages.dev model as tajulharamain). */
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(staticExport
    ? {
        output: "export" as const,
        images: { unoptimized: true },
      }
    : {
        images: {
          // Next 16 defaults to [75] only — personal photos need a higher
          // allowlisted value or the optimizer silently clamps / 400s.
          qualities: [75, 90],
          formats: ["image/avif", "image/webp"] as ("image/avif" | "image/webp")[],
          remotePatterns: [
            { protocol: "https" as const, hostname: "i.scdn.co" },
            { protocol: "https" as const, hostname: "mosaic.scdn.co" },
          ],
        },
      }),
  experimental: {
    optimizePackageImports: ["lucide-react", "motion"],
  },
  // Earlier demo used /writing — keep bookmarks working. Skipped on static
  // export (Cloudflare Pages) because `output: "export"` forbids redirects.
  ...(!staticExport
    ? {
        redirects: async () => [
          { source: "/writing", destination: "/", permanent: true },
          { source: "/writing/:slug", destination: "/", permanent: true },
          { source: "/blog", destination: "/", permanent: true },
          { source: "/blog/:slug", destination: "/", permanent: true },
          { source: "/projects", destination: "/", permanent: true },
          { source: "/projects/:slug", destination: "/", permanent: true },
          { source: "/experience", destination: "/", permanent: true },
          { source: "/about", destination: "/", permanent: true },
          { source: "/contact", destination: "/", permanent: true },
        ],
      }
    : {}),
};

export default nextConfig;
