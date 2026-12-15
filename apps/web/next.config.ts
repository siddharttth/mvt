import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets the Playwright server use its own build dir so it can run next to `npm run dev`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
