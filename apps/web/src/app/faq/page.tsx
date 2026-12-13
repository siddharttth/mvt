import type { Metadata } from "next";
import ContentPage from "@/components/seo/ContentPage";
import JsonLd from "@/components/seo/JsonLd";
import { FAQS } from "@/lib/faq";

const title = "Treatment in India: questions and answers";
const description = "How Curavia works for international patients: cost to share your case, how fast hospitals reply, privacy, travel and follow-up.";

export const metadata: Metadata = { title, description, alternates: { canonical: "/faq" } };

export default function Faq() {
  return (
    <ContentPage eyebrow="Questions" title="Before you decide." intro="Straight answers about getting treatment in India with Curavia.">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <div className="mt-10 divide-y divide-navy/15 border-y border-navy/15">
        {FAQS.map((f) => (
          <section key={f.q} className="py-6">
            <h2 className="text-2xl md:text-3xl">{f.q}</h2>
            <p className="mt-2 leading-relaxed text-navy/80">{f.a}</p>
          </section>
        ))}
      </div>
    </ContentPage>
  );
}
