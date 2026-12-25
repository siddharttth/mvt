import { expect, test } from "@playwright/test";

test("every page in the sitemap is indexable, unique and linked correctly", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  expect(paths.length).toBeGreaterThan(20);

  const titles = new Set<string>();
  const links = new Set<string>();
  for (const path of paths) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
    const html = await res.text();
    const title = html.match(/<title>(.*?)<\/title>/)?.[1] ?? "";
    expect(titles.has(title), `duplicate title on ${path}: ${title}`).toBe(false);
    titles.add(title);
    expect(html, path).toContain('rel="canonical"');
    expect(html, path).not.toContain('content="noindex');
    if (path !== "/register") expect(html.match(/<h1[\s>]/g)?.length, `h1 on ${path}`).toBe(1);
    for (const m of html.matchAll(/href="(\/(?:treatments|guides|treatment-in-india|faq)[^"#?]*)"/g)) links.add(m[1]);
  }
  for (const link of links) expect((await request.get(link)).status(), link).toBe(200);
});
