import type { MetadataRoute } from "next";
import { STORIES } from "@/components/landing/data";
import { HOSPITALS_ARE_REAL, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/faq", ...STORIES.map((s) => `/treatment-in-india/${s.id}`), "/register", ...(HOSPITALS_ARE_REAL ? ["/hospitals"] : [])];
  return paths.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: "weekly", priority: p === "" ? 1 : 0.7 }));
}
