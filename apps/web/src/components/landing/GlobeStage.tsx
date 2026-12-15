"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { STORIES, type Compare } from "./data";
import Hello from "./Hello";

const FINALE = STORIES.length + 1; // step index of the "you land in India" section

export default function GlobeStage() {
  const [step, setStep] = useState(0);

  // Which section is in the middle of the screen (used to light up the active text).
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-step]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.step));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const dim = (n: number) => `transition-opacity duration-700 ${step === n ? "opacity-100" : "md:opacity-25"}`;

  return (
    <div id="top" className="relative z-10">
      <div className="relative z-10">
        {/* 0. Hero */}
        <section data-step="0" data-cam="hero" className="relative mx-auto flex min-h-[80svh] max-w-[1560px] items-start px-6 pt-[calc(38svh+2.25rem)] md:min-h-svh md:flex-col md:items-stretch md:px-14 md:pt-0 lp-hero">
          <div className="lp-hero-copy max-w-[44rem]">
            <p className="flex flex-wrap items-center gap-x-3 text-sm font-semibold uppercase tracking-[0.16em] text-teal-deep">
              <span className="hidden h-px w-10 shrink-0 bg-teal md:block" /> <span className="whitespace-nowrap">Flying in from</span> <Hello />
            </p>
            <h1 className="lp-hero-title mt-5 text-[3.3rem] leading-[0.98]">
              Treatment in India. Someone with you <em>every step.</em>
            </h1>
            <p className="lp-hero-lead mt-7 max-w-xl text-lg leading-relaxed text-navy/80 md:text-xl">
              We compare hospital quotes for you, then look after your whole stay: airport pickup, hotel, hospital and the flight home. You can see every step, live.
            </p>
            <div className="lp-hero-cta mt-9 flex flex-col items-center gap-5 md:flex-row md:gap-x-8">
              <Link href="/register" className="lp-btn lp-btn-lg w-full md:w-auto">Share your case</Link>
              <a href="#journey" className="lp-link">See how it works</a>
            </div>

            {/* the same price comparison, for phones */}
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-navy/20 pt-5 md:hidden">
              <HeroFact label="Knee replacement" a="US $30,000–50,000" b="India $5,000–10,000" />
              <HeroFact label="Heart bypass" a="UK $25,000–40,000" b="India $6,000–12,000" />
              <p className="col-span-2 text-xs text-navy/55">Indicative prices, procedure only, before travel. Hospital quotes give the real figures. First replies within 48–72 hours.</p>
            </div>
          </div>

          {/* Price comparison across the foot of the hero */}
          <div className="lp-hero-facts hidden w-[56%] grid-cols-3 gap-8 border-t border-navy/20 pt-5 md:grid">
            <HeroFact label="Knee replacement" a="US $30,000–50,000" b="India $5,000–10,000" />
            <HeroFact label="Heart bypass" a="UK $25,000–40,000" b="India $6,000–12,000" />
            <HeroFact label="First hospital replies" a="Within 48–72 hours" b="Quote from 2–3 hospitals" />
            <p className="lp-hero-note col-span-3 -mt-5 text-xs text-navy/50">Indicative price ranges, procedure only, before travel. Real prices come from the quotes your hospitals send.</p>
          </div>
        </section>

        {/* One country at a time */}
        {STORIES.map((s, i) => (
          <section key={s.id} data-step={i + 1} data-cam={`s${i + 1}`} className="mx-auto flex min-h-[36svh] max-w-[1560px] items-start px-6 pb-8 pt-4 md:min-h-screen md:pb-0 md:pt-0 md:items-center md:px-14 md:pt-0">
            <div className={`w-full max-w-[36rem] ${dim(i + 1)}`}>
              <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-teal-deep">
                <span className="h-px w-10 bg-teal" /> {String(i + 1).padStart(2, "0")} · {s.country}
              </p>
              <h2 className="mt-4 text-[3.2rem] leading-[1] md:text-[5.4rem]">{s.headline}</h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-navy/80 md:text-xl">{s.line}</p>
              {s.compare && <CostBars c={s.compare} on={step === i + 1} />}
              {s.stat && (
                <div className="mt-9 border-t border-navy/20 pt-5">
                  <p className="font-display text-6xl text-navy md:text-7xl">{s.stat.big}</p>
                  <p className="mt-1 text-navy/70">{s.stat.caption}</p>
                </div>
              )}
            </div>
          </section>
        ))}

        {/* Finale: landing in India */}
        <section data-step={FINALE} data-cam="land" className="mx-auto flex min-h-[36svh] max-w-[1560px] items-start px-6 pb-8 pt-4 md:min-h-screen md:pb-0 md:pt-0 md:items-center md:px-14 md:pt-0">
          <div className={`max-w-[36rem] ${dim(FINALE)}`}>
            <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-teal-deep">
              <span className="h-px w-10 bg-teal" /> Then you land
            </p>
            <h2 className="mt-4 text-[3.6rem] leading-[1] md:text-[6rem]">India. <em>We have you.</em></h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-navy/80 md:text-xl">
              Partner hospitals in Delhi, Gurugram, Mumbai and Pune. We match your case to the best fit, and from the moment you land you are not on your own.
            </p>
            <div className="mt-9 flex justify-center pb-6 md:block md:pb-0">
              <Link href="/register" className="lp-btn lp-btn-lg w-full md:w-auto">Start your case</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function HeroFact({ label, a, b }: { label: string; a: string; b: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/55">{label}</p>
      <p className="mt-1 font-display text-lg text-navy/60 line-through md:text-xl decoration-navy/30 decoration-1">{a}</p>
      <p className="font-display text-xl text-teal md:text-2xl">{b}</p>
    </div>
  );
}

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

// Two bars, no box: what it costs at home against what it costs in India.
function CostBars({ c, on }: { c: Compare; on: boolean }) {
  return (
    <div className={`mt-9 space-y-5 border-t border-navy/20 pt-5 ${on ? "lp-bars-on" : ""}`}>
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-navy/55">{c.procedure}, indicative</p>
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-navy/70">{c.home}</span>
          <span className="font-display text-2xl text-navy">{money(c.homeLow)}–{money(c.homeHigh)}</span>
        </div>
        <div className="mt-2 h-2.5 rounded-full bg-navy/10"><div className="lp-bar h-full rounded-full bg-navy" style={{ width: "100%" }} /></div>
      </div>
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <span className="font-semibold text-teal">India</span>
          <span className="font-display text-2xl text-teal">{money(c.indiaLow)}–{money(c.indiaHigh)}</span>
        </div>
        <div className="mt-2 h-2.5 rounded-full bg-navy/10"><div className="lp-bar h-full rounded-full bg-teal" style={{ width: `${(c.indiaHigh / c.homeHigh) * 100}%` }} /></div>
      </div>
      <p className="text-xs text-navy/50">Procedure cost only, before flights and hotel. Your quotes give exact figures.</p>
    </div>
  );
}
