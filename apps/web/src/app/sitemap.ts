import type { MetadataRoute } from "next";
import { STORIES } from "@/components/landing/data";
import { GUIDES } from "@/lib/content/guides";
import { TREATMENTS } from "@/lib/content/treatments";
import { UPDATED } from "@/lib/content/types";
import { HOSPITALS_ARE_REAL, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/treatments", ...TREATMENTS.map((t) => `/treatments/${t.slug}`),
    "/guides", ...GUIDES.map((g) => `/guides/${g.slug}`),
    ...STORIES.map((s) => `/treatment-in-india/${s.id}`),
    "/faq", "/register",
    ...(HOSPITALS_ARE_REAL ? ["/hospitals"] : []),
  ];
  return paths.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: UPDATED }));
}
