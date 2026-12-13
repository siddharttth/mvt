import Link from "next/link";
import ContentPage from "./ContentPage";
import JsonLd from "./JsonLd";
import { Faqs, Sections, Sources, breadcrumbs } from "./parts";
import { UPDATED, type Page } from "@/lib/content/types";
import { SITE_URL } from "@/lib/site";

/** One treatment or guide page. */
export default function Article({ page, parent, related }: { page: Page; parent: { name: string; path: string }; related: { href: string; label: string }[] }) {
  const path = `${parent.path}/${page.slug}`;
  return (
    <ContentPage eyebrow={parent.name} title={page.h1} intro={page.intro} crumbs={[parent, { name: page.name, path }]}>
      <JsonLd data={breadcrumbs([parent, { name: page.name, path }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "MedicalWebPage", name: page.title, description: page.description, url: `${SITE_URL}${path}`, dateModified: UPDATED, publisher: { "@id": `${SITE_URL}/#org` } }} />
      {page.facts && (
        <dl className="mt-10 border-y border-navy/15 max-sm:divide-y max-sm:divide-navy/10 sm:grid sm:grid-cols-3">
          {page.facts.map((f) => (
            <div key={f.label} className="flex items-baseline justify-between gap-4 py-3 sm:block sm:py-4 sm:pr-4">
              <dt className="text-sm text-navy/65">{f.label}</dt>
              <dd className="font-display text-xl text-teal-deep max-sm:text-right sm:mt-1 sm:text-2xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <Sections sections={page.sections} />
      <Faqs faqs={page.faqs} />
      <section className="mt-12">
        <h2 className="text-2xl md:text-3xl">Read next</h2>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          {related.map((r) => <li key={r.href}><Link href={r.href} className="underline underline-offset-4">{r.label}</Link></li>)}
        </ul>
      </section>
      <Sources sources={page.sources} />
    </ContentPage>
  );
}
