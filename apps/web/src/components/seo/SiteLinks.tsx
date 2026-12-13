import Link from "next/link";
import { STORIES } from "@/components/landing/data";
import { GUIDES } from "@/lib/content/guides";
import { TREATMENTS } from "@/lib/content/treatments";

/** Crawlable links between the public pages, so every page is a click or two from any other. */
export default function SiteLinks() {
  const groups = [
    { title: "Treatments", links: TREATMENTS.map((t) => ({ href: `/treatments/${t.slug}`, label: t.name })) },
    { title: "Planning your trip", links: [...GUIDES.map((g) => ({ href: `/guides/${g.slug}`, label: g.name })), { href: "/faq", label: "Questions and answers" }] },
    { title: "Where you're from", links: STORIES.map((s) => ({ href: `/treatment-in-india/${s.id}`, label: `For patients from ${s.id === "canada" ? "Canada" : `the ${s.country}`}` })) },
  ];
  return (
    <nav aria-label="More about Curavia" className="mx-auto grid max-w-4xl gap-6 text-left sm:grid-cols-3">
      {groups.map((g) => (
        <div key={g.title}>
          <p className="font-semibold text-navy">{g.title}</p>
          <ul className="mt-1">
            {g.links.map((l) => <li key={l.href}><Link href={l.href} className="inline-block py-1 hover:underline">{l.label}</Link></li>)}
          </ul>
        </div>
      ))}
    </nav>
  );
}
