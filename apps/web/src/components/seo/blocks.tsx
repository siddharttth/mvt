import Link from "next/link";
import JsonLd from "./JsonLd";
import { Art, Icon, type IconName } from "./art";
import { UPDATED, type Section, type Source } from "@/lib/content/types";
import { SITE_URL } from "@/lib/site";
import { usd } from "@/lib/format";

export const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: [{ name: "Curavia", path: "" }, ...trail].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE_URL}${c.path}` })),
});

export const CARD = "rounded-3xl bg-[#fffdf6] p-5 sm:p-7";

export function Badge({ icon }: { icon: IconName }) {
  return <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-[var(--tint)] text-teal-deep"><Icon name={icon} /></span>;
}

export function Heading({ icon, children }: { icon: IconName; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <Badge icon={icon} />
      <h2 className="text-[1.9rem] leading-tight md:text-4xl">{children}</h2>
    </div>
  );
}

export function FactTiles({ facts, icons = ["tag", "clock", "report"] }: { facts: { label: string; value: string }[]; icons?: IconName[] }) {
  return (
    <dl className="grid gap-3 sm:grid-cols-3">
      {facts.map((f, i) => (
        <div key={f.label} className="flex items-center gap-4 rounded-3xl bg-[#fffdf6] p-4 sm:p-5">
          <Badge icon={icons[i % 3]} />
          <div>
            <dt className="text-sm text-navy/65">{f.label}</dt>
            <dd className="font-display text-2xl leading-tight text-navy">{f.value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

export type Step = { icon: IconName; title: string; note: string };

/** The trip as a picture: a line of stops, down the page on phones and across it on desktop. */
export function Journey({ title, steps }: { title: string; steps: Step[] }) {
  return (
    <section className={`${CARD} mt-5`}>
      <Heading icon="pin">{title}</Heading>
      <ol className="mt-6 lg:flex">
        {steps.map((s, i) => (
          <li key={s.title} className="relative flex gap-4 pb-5 last:pb-0 lg:flex-1 lg:flex-col lg:items-center lg:gap-3 lg:pb-0 lg:text-center">
            {i < steps.length - 1 && <span aria-hidden="true" className="absolute left-6 top-12 bottom-0 w-0.5 bg-[var(--tint)] lg:left-1/2 lg:top-6 lg:bottom-auto lg:h-0.5 lg:w-full" />}
            <span className="relative grid size-12 shrink-0 place-items-center rounded-full border-2 border-teal bg-[#fffdf6] text-teal-deep"><Icon name={s.icon} className="size-6" /></span>
            <div className="max-lg:pt-1">
              <p className="font-semibold leading-snug">{s.title}</p>
              <p className="text-sm text-navy/65">{s.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export const tripSteps = (treatment: string): Step[] => [
  { icon: "report", title: "Send reports", note: "About 5 minutes" },
  { icon: "chat", title: "Hospital opinions", note: "48–72 hours" },
  { icon: "plane", title: "Fly to India", note: "Visa and pickup" },
  { icon: "hospital", title: treatment, note: "At the hospital" },
  { icon: "bed", title: "Recover", note: "Hotel nearby" },
  { icon: "home", title: "Fly home", note: "When cleared" },
];

/** Price ranges on one shared scale, so bar positions compare honestly. Every bar is also labelled in text. */
export function RangeBars({ rows, max }: { rows: { label: string; low: number; high: number; color: string; href?: string }[]; max: number }) {
  return (
    <div className="mt-5">
      <ul className="space-y-4">
        {rows.map((r) => (
          <li key={r.label}>
            <div className="flex items-baseline justify-between gap-3">
              {r.href ? <Link href={r.href} className="font-semibold hover:underline">{r.label}</Link> : <span className="font-semibold">{r.label}</span>}
              <span className="shrink-0 tabular-nums text-navy/80">{usd(r.low)}–{usd(r.high)}</span>
            </div>
            <div className="relative mt-1.5 h-3 rounded-full bg-navy/[0.07]">
              <span className="absolute inset-y-0 rounded-full" style={{ left: `${(r.low / max) * 100}%`, width: `${((r.high - r.low) / max) * 100}%`, background: r.color }} />
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-2 flex justify-between text-xs tabular-nums text-navy/55" aria-hidden="true"><span>$0</span><span>{usd(max / 2)}</span><span>{usd(max)}</span></div>
    </div>
  );
}

export const HOME_COLOR = "#123458"; // navy
export const INDIA_COLOR = "#35858e"; // teal

const LOOK: Record<NonNullable<Section["kind"]>, IconName> = { checklist: "report", chips: "tag", text: "chat", alert: "alert", questions: "question", risks: "shield" };

function Body({ s }: { s: Section }) {
  return (
    <>
      {s.p?.map((p) => <p key={p} className="mt-4 max-w-[75ch] leading-relaxed text-navy/80">{p}</p>)}
      {s.list && s.kind === "chips" && (
        <ul className="mt-5 flex flex-wrap gap-2">{s.list.map((t) => <li key={t} className="rounded-full bg-[var(--tint)] px-4 py-2 text-[0.95rem] font-semibold text-navy">{t}</li>)}</ul>
      )}
      {s.list && s.kind === "questions" && (
        <ol className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {s.list.map((t, i) => (
            <li key={t} className="flex gap-3 rounded-2xl bg-[var(--tint)] p-4">
              <span className="font-display text-3xl leading-none text-[var(--ink)]">{i + 1}</span>
              <span className="leading-snug">{t}</span>
            </li>
          ))}
        </ol>
      )}
      {s.list && s.kind !== "chips" && s.kind !== "questions" && (
        <ul className="mt-5 space-y-3">
          {s.list.map((t) => (
            <li key={t} className="flex gap-3 leading-snug">
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[var(--tint)] text-[var(--ink)]"><Icon name={s.kind === "risks" ? "alert" : "check"} className="size-3.5" /></span>
              {t}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/**
 * Each section as a card shaped by what it holds. Plain cards pair up first (after `lead`, if given), then warnings
 * and the question list take full rows, so the grid never leaves a hole.
 */
export function Cards({ sections, lead }: { sections: Section[]; lead?: React.ReactNode }) {
  const paired = sections.filter((s) => s.kind !== "alert" && s.kind !== "questions");
  const wide = [...sections.filter((s) => s.kind === "alert"), ...sections.filter((s) => s.kind === "questions")];
  const odd = (paired.length + (lead ? 1 : 0)) % 2 === 1;
  return (
    <div className="mt-5 grid gap-5 lg:grid-cols-2">
      {lead}
      {paired.map((s, i) => (
        <section key={s.h} className={`${CARD} ${odd && i === paired.length - 1 ? "lg:col-span-2" : ""}`}>
          <Heading icon={s.h === "A typical stay" ? "bed" : LOOK[s.kind ?? "text"]}>{s.h}</Heading>
          <Body s={s} />
        </section>
      ))}
      {wide.map((s) => s.kind === "alert" ? (
        <section key={s.h} className="rounded-3xl border-2 border-teal bg-[#fffdf6] p-5 sm:p-7 lg:col-span-2">
          <div className="flex items-center gap-3">
            <Icon name="alert" className="size-8" />
            <h2 className="text-[1.9rem] leading-tight md:text-4xl">{s.h}</h2>
          </div>
          <Body s={s} />
        </section>
      ) : (
        <section key={s.h} className={`${CARD} lg:col-span-2`}>
          <Heading icon="question">{s.h}</Heading>
          <Body s={s} />
        </section>
      ))}
    </div>
  );
}

/** Closed by default so the page scans; the answers stay in the HTML for search engines. */
export function Accordion({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="space-y-3">
      {faqs.map((f) => (
        <details key={f.q} className="group rounded-2xl bg-[#fffdf6] open:shadow-sm">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
            <h3 className="text-[1.45rem] leading-tight">{f.q}</h3>
            <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--tint)] text-xl text-[var(--ink)] transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="max-w-[75ch] px-5 pb-5 leading-relaxed text-navy/80">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export const faqData = (faqs: { q: string; a: string }[]) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });

export function Faqs({ faqs }: { faqs: { q: string; a: string }[] }) {
  if (!faqs.length) return null;
  return (
    <section className="mt-10 lg:grid lg:grid-cols-[1fr_2fr] lg:items-start lg:gap-10">
      <JsonLd data={faqData(faqs)} />
      <Heading icon="chat">Common questions</Heading>
      <div className="max-lg:mt-4"><Accordion faqs={faqs} /></div>
    </section>
  );
}

/** A picture link to another treatment or guide. */
export function Tile({ slug, href, name, note }: { slug: string; href: string; name: string; note?: string }) {
  return (
    <Link href={href} className="group flex items-center gap-4 rounded-3xl bg-[#fffdf6] p-3 pr-5 transition-transform hover:-translate-y-0.5">
      <span className="grid size-20 shrink-0 place-items-center rounded-2xl bg-[var(--tint)]"><Art slug={slug} className="size-14" /></span>
      <span>
        <span className="block font-display text-2xl leading-tight group-hover:underline">{name}</span>
        {note && <span className="block text-sm text-navy/65">{note}</span>}
      </span>
    </Link>
  );
}

export function Sources({ sources }: { sources: Source[] }) {
  const date = new Date(UPDATED).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <section className="mt-10 grid gap-x-16 gap-y-3 border-t border-navy/15 pt-5 text-sm text-navy/65 lg:grid-cols-2">
      <p>Last updated {date}. General information, not medical advice. Talk to a doctor before making decisions.</p>
      <div>
        <p className="font-semibold">Sources</p>
        <ul className="mt-1 space-y-1">{sources.map((s) => <li key={s.url}><a href={s.url} rel="noopener" target="_blank" className="underline underline-offset-4">{s.label}</a></li>)}</ul>
      </div>
    </section>
  );
}
