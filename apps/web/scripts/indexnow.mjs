// Tells Bing and other IndexNow engines that pages changed. Run after a deploy: node scripts/indexnow.mjs
// The key is public by design: it only proves we control the site (public/<key>.txt).
const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://healwithcuravia.vercel.app").replace(/\/$/, "");
const key = "04c8b59b98f11c5d1ec2a4f78561397d";
const xml = await (await fetch(`${site}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList }),
});
console.log(res.status, `${urlList.length} URLs sent`);
