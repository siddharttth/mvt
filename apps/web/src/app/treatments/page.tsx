import type { Metadata } from "next";
import Link from "next/link";
import ContentPage from "@/components/seo/ContentPage";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbs } from "@/components/seo/parts";
import { TREATMENTS } from "@/lib/content/treatments";

export const metadata: Metadata = {
  title: "Treatments in India for international patients",
  description: "Surgery and treatment in India for patients from abroad: joints, heart, spine, cancer, IVF, eyes, weight loss and transplants.",
  alternates: { canonical: "/treatments" },
};

export default function Treatments() {
  return (
    <ContentPage eyebrow="Treatments" title="What are you looking for?" intro="What each treatment involves, what to send hospitals, how long to stay and what to ask before you decide.">
      <JsonLd data={breadcrumbs([{ name: "Treatments", path: "/treatments" }])} />
      <ul className="mt-10 divide-y divide-navy/15 border-y border-navy/15">
        {TREATMENTS.map((t) => (
          <li key={t.slug}>
            <Link href={`/treatments/${t.slug}`} className="block py-5 hover:text-teal-deep">
              <h2 className="text-2xl md:text-3xl">{t.name}</h2>
              <p className="mt-1 leading-relaxed text-navy/75">{t.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </ContentPage>
  );
}
