import type { Metadata } from "next";
import Link from "next/link";
import ContentPage from "@/components/seo/ContentPage";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbs } from "@/components/seo/parts";
import { GUIDES } from "@/lib/content/guides";

export const metadata: Metadata = {
  title: "Guides to medical travel to India",
  description: "Visa, safety and cost guides for patients from the US, UK and Canada planning treatment in India.",
  alternates: { canonical: "/guides" },
};

export default function Guides() {
  return (
    <ContentPage eyebrow="Guides" title="Plan it properly." intro="The visa, the safety questions and the full cost, before you book anything.">
      <JsonLd data={breadcrumbs([{ name: "Guides", path: "/guides" }])} />
      <ul className="mt-10 divide-y divide-navy/15 border-y border-navy/15">
        {GUIDES.map((g) => (
          <li key={g.slug}>
            <Link href={`/guides/${g.slug}`} className="block py-5 hover:text-teal-deep">
              <h2 className="text-2xl md:text-3xl">{g.name}</h2>
              <p className="mt-1 leading-relaxed text-navy/75">{g.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </ContentPage>
  );
}
