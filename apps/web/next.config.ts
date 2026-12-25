import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets the Playwright server use its own build dir so it can run next to `npm run dev`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // No remote image hosts on purpose: every image is served from /public, so nothing hotlinks someone else's site.
};

export default nextConfig;
