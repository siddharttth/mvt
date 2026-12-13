import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContentPage from "@/components/seo/ContentPage";
import JsonLd from "@/components/seo/JsonLd";
import { Sections, Sources, breadcrumbs } from "@/components/seo/parts";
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

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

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

      {c && (
        <section className="mt-12">
          <h2 className="text-3xl md:text-4xl">{c.procedure}: indicative cost</h2>
          <dl className="mt-4 divide-y divide-navy/15 border-y border-navy/15">
            <div className="flex justify-between gap-4 py-3"><dt>{c.home}</dt><dd className="font-semibold">{money(c.homeLow)}–{money(c.homeHigh)}</dd></div>
            <div className="flex justify-between gap-4 py-3 text-teal-deep"><dt>India</dt><dd className="font-semibold">{money(c.indiaLow)}–{money(c.indiaHigh)}</dd></div>
          </dl>
          <p className="mt-3 text-sm text-navy/65">Procedure only, in US dollars, before flights and hotel. These are indicative ranges from public price guides; your hospital quotes give the real figures.</p>
        </section>
      )}

      <Sections sections={COUNTRY_NOTES[country].sections} />

      <section className="mt-12">
        <h2 className="text-3xl md:text-4xl">From {who.name} to India and home again</h2>
        <ol className="mt-4 divide-y divide-navy/15 border-y border-navy/15">
          {JOURNEY.map((j) => (
            <li key={j.title} className="py-4">
              <h3 className="text-2xl">{j.title}</h3>
              <p className="mt-1 leading-relaxed text-navy/80">{j.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <Sources sources={COUNTRY_NOTES[country].sources} />
    </ContentPage>
  );
}
