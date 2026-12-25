import type { Metadata } from "next";
import Link from "next/link";
import ContentPage from "@/components/seo/ContentPage";
import JsonLd from "@/components/seo/JsonLd";
import { Art } from "@/components/seo/art";
import { breadcrumbs } from "@/components/seo/blocks";
import { TREATMENTS } from "@/lib/content/treatments";
import { usd } from "@/lib/format";

export const metadata: Metadata = {
  title: "Treatments in India for international patients",
  description: "Surgery and treatment in India for patients from abroad: joints, heart, spine, cancer, IVF, eyes, weight loss and transplants.",
  alternates: { canonical: "/treatments" },
};

export default function Treatments() {
  return (
    <ContentPage eyebrow="Treatments" title="What are you looking for?" intro="What each treatment involves, what to send hospitals, how long to stay and what to ask before you decide.">
      <JsonLd data={breadcrumbs([{ name: "Treatments", path: "/treatments" }])} />
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {TREATMENTS.map((t) => (
          <li key={t.slug}>
            <Link href={`/treatments/${t.slug}`} className="group flex h-full overflow-hidden rounded-3xl bg-[#fffdf6] transition-transform hover:-translate-y-1 max-sm:items-center sm:flex-col">
              <span className="grid shrink-0 place-items-center max-sm:m-3 max-sm:size-20 max-sm:rounded-2xl sm:h-40 bg-[var(--tint)]">
                <Art slug={t.slug} className="size-14 transition-transform group-hover:scale-105 sm:size-28" />
              </span>
              <span className="flex grow flex-col p-4 max-sm:pl-1">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-deep">{t.group}</span>
                <h2 className="mt-1 text-2xl leading-tight">{t.name}</h2>
                <span className="mt-auto pt-2 text-sm text-navy/70">{t.price ? `${usd(t.price[0])}–${usd(t.price[1])}` : "Priced from your reports"}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </ContentPage>
  );
}
