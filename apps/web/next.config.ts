import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets the Playwright server use its own build dir so it can run next to `npm run dev`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "medanta.org" },
      { protocol: "https", hostname: "images.medanta.org" },
      { protocol: "https", hostname: "sahyadrihospital.com" },
      { protocol: "https", hostname: "images.sahyadrihospital.org" },
      { protocol: "https", hostname: "fortishealthcare.com" },
      { protocol: "https", hostname: "images.fortishealthcare.org" },
      { protocol: "https", hostname: "apollofertility.com" },
      { protocol: "https", hostname: "images.apollofertility.com" },
    ],
  },
};

export default nextConfig;
