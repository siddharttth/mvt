// One place for what search engines need to know about the site.
// Set NEXT_PUBLIC_SITE_URL when a custom domain is added: canonicals, sitemap and social cards all follow it.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://healwithcuravia.vercel.app").replace(/\/$/, "");
export const SITE_NAME = "Curavia";
export const SITE_TITLE = "Medical treatment in India for US, UK & Canada patients | Curavia";
export const SITE_DESCRIPTION =
  "Compare quotes from hospitals in India, then let one coordinator run your whole stay: airport pickup, hotel, hospital and the flight home. Free to share your case.";

// The hospitals in the database are demo data. Flip to true once real partners are loaded,
// and /hospitals becomes indexable and joins the sitemap.
export const HOSPITALS_ARE_REAL = false;
