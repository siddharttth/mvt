import ContentPage from "./ContentPage";
import JsonLd from "./JsonLd";
import PriceOverview from "./PriceOverview";
import { CARD, Cards, FactTiles, Faqs, HOME_COLOR, Heading, INDIA_COLOR, Journey, RangeBars, Sources, Tile, breadcrumbs, tripSteps } from "./blocks";
import { STORIES } from "@/components/landing/data";
import { UPDATED, type Page } from "@/lib/content/types";
import { SITE_URL } from "@/lib/site";

/** One treatment or guide page. */
export default function Article({ page, parent, related }: { page: Page; parent: { name: string; path: string }; related: { slug: string; href: string; name: string }[] }) {
  const path = `${parent.path}/${page.slug}`;
  // Only two procedures have a sourced price for care at home, so only they get a comparison.
  const home = STORIES.map((s) => s.compare).find((c) => c && page.name.toLowerCase().startsWith(c.procedure.toLowerCase()));

  const price = page.price && (
    <section className={CARD}>
      <Heading icon="wallet">Price estimate</Heading>
      <RangeBars
        max={home ? 50000 : 15000}
        rows={[
          ...(home ? [{ label: home.home, low: home.homeLow, high: home.homeHigh, color: HOME_COLOR }] : []),
          { label: "India", low: page.price[0], high: page.price[1], color: INDIA_COLOR },
        ]}
      />
      <p className="mt-3 text-sm text-navy/65">Indicative, procedure only, in US dollars, before flights and hotel. Your hospital quotes give the real figures.</p>
    </section>
  );

  return (
    <ContentPage eyebrow={parent.name} title={page.h1} intro={page.intro} art={page.slug} crumbs={[parent, { name: page.name, path }]}>
      <JsonLd data={breadcrumbs([parent, { name: page.name, path }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "MedicalWebPage", name: page.title, description: page.description, url: `${SITE_URL}${path}`, dateModified: UPDATED, publisher: { "@id": `${SITE_URL}/#org` } }} />
      {/* the cost guide shows its prices as a chart instead */}
      {page.facts && page.slug !== "cost-of-treatment-in-india" && <div className="mt-5"><FactTiles facts={page.facts} icons={page.factIcons} /></div>}
      {page.step && <Journey title="Your trip at a glance" steps={tripSteps(page.step)} />}
      {page.steps && <Journey title="How to apply" steps={page.steps} />}
      {page.slug === "cost-of-treatment-in-india" && <PriceOverview />}
      <Cards sections={page.sections} lead={price} />
      <Faqs faqs={page.faqs} />
      <section className="mt-10">
        <h2 className="text-3xl md:text-4xl">Read next</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((r) => <li key={r.href}><Tile {...r} /></li>)}
        </ul>
      </section>
      <Sources sources={page.sources} />
    </ContentPage>
  );
}
