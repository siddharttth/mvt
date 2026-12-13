import type { Metadata } from "next";
import ContentPage from "@/components/seo/ContentPage";
import JsonLd from "@/components/seo/JsonLd";
import { Accordion, Heading, Journey, faqData, tripSteps } from "@/components/seo/blocks";
import type { IconName } from "@/components/seo/art";
import { FAQS } from "@/lib/faq";

const title = "Treatment in India: questions and answers";
const description = "How Curavia works for international patients: cost to share your case, how fast hospitals reply, privacy, travel and follow-up.";

export const metadata: Metadata = { title, description, alternates: { canonical: "/faq" } };

const TOPICS: { id: (typeof FAQS)[number]["topic"]; name: string; icon: IconName }[] = [
  { id: "start", name: "Getting started", icon: "report" },
  { id: "care", name: "Privacy and care", icon: "shield" },
  { id: "travel", name: "Travel and after", icon: "plane" },
];

export default function Faq() {
  return (
    <ContentPage eyebrow="Questions" title="Before you decide." intro="Straight answers about getting treatment in India with Curavia.">
      <JsonLd data={faqData(FAQS)} />
      <Journey title="How it works" steps={tripSteps("Treatment")} />
      <nav aria-label="Question topics" className="mt-6 flex flex-wrap gap-2">
        {TOPICS.map((t) => <a key={t.id} href={`#${t.id}`} className="rounded-full bg-[#fffdf6] px-4 py-2 font-semibold hover:bg-[var(--tint)]">{t.name}</a>)}
      </nav>
      <div className="mt-6 grid gap-8 lg:grid-cols-3 lg:items-start lg:gap-5">
        {TOPICS.map((t) => (
          <section key={t.id} id={t.id} className="scroll-mt-6">
            <Heading icon={t.icon}>{t.name}</Heading>
            <div className="mt-4"><Accordion faqs={FAQS.filter((f) => f.topic === t.id)} /></div>
          </section>
        ))}
      </div>
    </ContentPage>
  );
}
