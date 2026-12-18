import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const coachingRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // This app lives in a subdirectory of the portfolio repo.
  turbopack: {
    root: coachingRoot,
  },
};

export default nextConfig;
