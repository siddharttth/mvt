import JsonLd from "./JsonLd";
import { UPDATED, type Section, type Source } from "@/lib/content/types";
import { SITE_URL } from "@/lib/site";

export const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: [{ name: "Curavia", path: "" }, ...trail].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE_URL}${c.path}` })),
});

export function Sections({ sections }: { sections: Section[] }) {
  return sections.map((s) => (
    <section key={s.h} className="mt-12">
      <h2 className="text-3xl md:text-4xl">{s.h}</h2>
      {s.p?.map((p) => <p key={p} className="mt-3 leading-relaxed text-navy/80">{p}</p>)}
      {s.list && <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-navy/80">{s.list.map((i) => <li key={i}>{i}</li>)}</ul>}
    </section>
  ));
}

export function Faqs({ faqs }: { faqs: { q: string; a: string }[] }) {
  if (!faqs.length) return null;
  return (
    <section className="mt-12">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <h2 className="text-3xl md:text-4xl">Common questions</h2>
      {faqs.map((f) => (
        <div key={f.q} className="mt-4">
          <h3 className="text-2xl">{f.q}</h3>
          <p className="mt-1 leading-relaxed text-navy/80">{f.a}</p>
        </div>
      ))}
    </section>
  );
}

export function Sources({ sources }: { sources: Source[] }) {
  const date = new Date(UPDATED).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <section className="mt-12 border-t border-navy/15 pt-5 text-sm text-navy/65">
      <p>Last updated {date}. General information, not medical advice. Talk to a doctor before making decisions.</p>
      <p className="mt-3 font-semibold">Sources</p>
      <ul className="mt-1 space-y-1">{sources.map((s) => <li key={s.url}><a href={s.url} rel="noopener" target="_blank" className="underline underline-offset-4">{s.label}</a></li>)}</ul>
    </section>
  );
}
