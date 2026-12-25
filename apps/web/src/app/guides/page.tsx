import type { Metadata } from "next";
import Link from "next/link";
import ContentPage from "@/components/seo/ContentPage";
import JsonLd from "@/components/seo/JsonLd";
import { Art } from "@/components/seo/art";
import { breadcrumbs } from "@/components/seo/blocks";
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
      <ul className="mt-5 grid gap-4 md:grid-cols-3">
        {GUIDES.map((g) => (
          <li key={g.slug}>
            <Link href={`/guides/${g.slug}`} className="group block h-full overflow-hidden rounded-3xl bg-[#fffdf6] transition-transform hover:-translate-y-1">
              <span className="grid h-44 place-items-center bg-[var(--tint)]"><Art slug={g.slug} className="size-32" /></span>
              <span className="block p-5">
                <h2 className="text-3xl leading-tight group-hover:underline">{g.name}</h2>
                <span className="mt-2 block leading-relaxed text-navy/75">{g.description}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </ContentPage>
  );
}
