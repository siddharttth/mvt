import { CARD, HOME_COLOR, Heading, INDIA_COLOR, RangeBars } from "./blocks";
import { STORIES } from "@/components/landing/data";
import { TREATMENTS } from "@/lib/content/treatments";

/** Every price we publish, in one picture. */
export default function PriceOverview() {
  return (
    <div className="mt-5 grid gap-5 lg:grid-cols-2">
      <section className={CARD}>
        <Heading icon="wallet">Estimates in India</Heading>
        <RangeBars max={15000} rows={TREATMENTS.flatMap((t) => (t.price ? [{ label: t.name, low: t.price[0], high: t.price[1], color: INDIA_COLOR, href: `/treatments/${t.slug}` }] : []))} />
        <p className="mt-3 text-sm text-navy/65">Treatments not shown here are priced from your reports.</p>
      </section>
      <section className={CARD}>
        <Heading icon="tag">Home and India</Heading>
        {STORIES.flatMap((s) => (s.compare ? [s.compare] : [])).map((c) => (
          <div key={c.procedure} className="mt-6">
            <h3 className="text-2xl">{c.procedure}</h3>
            <RangeBars max={50000} rows={[{ label: c.home, low: c.homeLow, high: c.homeHigh, color: HOME_COLOR }, { label: "India", low: c.indiaLow, high: c.indiaHigh, color: INDIA_COLOR }]} />
          </div>
        ))}
        <p className="mt-3 text-sm text-navy/65">Procedure only, US dollars, indicative ranges from public price guides.</p>
      </section>
    </div>
  );
}
