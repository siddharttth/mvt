import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Search and AI crawlers may read the public pages. Signed-in areas and the API are off limits.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/app", "/console", "/hospital/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
