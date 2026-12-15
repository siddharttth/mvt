import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContentPage from "@/components/seo/ContentPage";
import JsonLd from "@/components/seo/JsonLd";
import { CARD, Cards, HOME_COLOR, Heading, INDIA_COLOR, Journey, RangeBars, Sources, breadcrumbs, tripSteps } from "@/components/seo/blocks";
import { COUNTRY_NOTES } from "@/lib/content/countries";
import { JOURNEY, STORIES } from "@/components/landing/data";

type Props = { params: Promise<{ country: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => STORIES.map((s) => ({ country: s.id }));

const PEOPLE: Record<string, { name: string; people: string }> = {
  usa: { name: "the US", people: "American" },
  uk: { name: "the UK", people: "British" },
  canada: { name: "Canada", people: "Canadian" },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  const story = STORIES.find((s) => s.id === country);
  if (!story) return {};
  const who = PEOPLE[country];
  const title = `Medical treatment in India for ${who.people} patients`;
  const description = `Travelling from ${who.name} to India for treatment: how it works, how fast hospitals reply${story.compare ? `, indicative ${story.compare.procedure.toLowerCase()} costs` : ""} and what support you get.`;
  return { title, description, alternates: { canonical: `/treatment-in-india/${country}` } };
}

export default async function CountryPage({ params }: Props) {
  const { country } = await params;
  const story = STORIES.find((s) => s.id === country);
  if (!story) notFound();
  const who = PEOPLE[country];
  const c = story.compare;

  return (
    <ContentPage eyebrow={`From ${who.name}`} title={`Treatment in India for ${who.people} patients.`} intro={story.line}>
      <JsonLd data={breadcrumbs([{ name: `For ${who.people} patients`, path: `/treatment-in-india/${country}` }])} />
      <Journey title={`From ${who.name} to India and home again`} steps={tripSteps("Treatment")} />

      <Cards sections={COUNTRY_NOTES[country].sections} lead={c && (
        <section className={CARD}>
          <Heading icon="wallet">{c.procedure}: indicative cost</Heading>
          <RangeBars max={50000} rows={[{ label: c.home, low: c.homeLow, high: c.homeHigh, color: HOME_COLOR }, { label: "India", low: c.indiaLow, high: c.indiaHigh, color: INDIA_COLOR }]} />
          <p className="mt-3 text-sm text-navy/65">Procedure only, in US dollars, before flights and hotel. These are indicative ranges from public price guides; your hospital quotes give the real figures.</p>
        </section>
      )} />

      <section className="mt-10">
        <h2 className="text-3xl md:text-4xl">What happens, step by step</h2>
        <ol className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {JOURNEY.map((j, i) => (
            <li key={j.title} className={CARD}>
              <p className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-[var(--tint)] font-display text-2xl text-[var(--ink)]">{i + 1}</span>
                <span className="text-sm font-semibold text-[var(--ink)]">{j.when}</span>
              </p>
              <h3 className="mt-3 text-2xl">{j.title}</h3>
              <p className="mt-1 leading-relaxed text-navy/80">{j.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <Sources sources={COUNTRY_NOTES[country].sources} />
    </ContentPage>
  );
}
