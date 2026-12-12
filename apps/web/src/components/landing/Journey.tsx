"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ACTS, JOURNEY } from "./data";
import Reveal from "./Reveal";

// Which first step each act starts on.
const ACT_START = ACTS.map((_, a) => JOURNEY.findIndex((s) => s.act === a));

// Text only. The map behind it is the same globe from the top of the page (see WorldStage).
export default function Journey() {
  const [step, setStep] = useState(-1);

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-jstep]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.jstep));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="journey" className="relative z-10 text-lime">
      {/* Intro: the ball has just dropped in */}
      <div data-jstep={-1} data-cam="j-1" data-act={0} className="mx-auto flex min-h-[32svh] max-w-[1560px] items-start px-6 pb-8 pt-4 md:min-h-screen md:items-center md:px-14 md:pb-0 md:pt-0">
        <Reveal className="max-w-[40rem]">
          <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-lime"><span className="h-px w-10 bg-lime" /> How it works</p>
          <h2 className="mt-4 text-[3.4rem] leading-[1] md:text-[6rem]">From your first message to <em className="!text-lime">your flight home.</em></h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-lime/90 md:text-xl">
            Nine steps in three acts, all in one place. You arrange your own flights and travel documents; we tell you exactly what to book and when.
          </p>
        </Reveal>
      </div>

      {ACTS.map((act, a) => (
        <div key={act.name}>
          {a > 0 && (
            <div data-jstep={ACT_START[a] - 1} data-cam={`j${ACT_START[a] - 1}`} data-act={a} className="mx-auto flex min-h-[32svh] max-w-[1560px] items-start px-6 pb-8 pt-4 md:min-h-[80vh] md:items-center md:px-14 md:pb-0 md:pt-0">
              <div className="max-w-[40rem]">
                <p className="font-display text-[5rem] leading-none text-lime md:text-[11rem]">{act.roman}</p>
                <h3 className="mt-2 text-4xl md:text-7xl">{act.name}</h3>
                <p className="mt-3 text-lg text-lime/90 md:text-xl">{act.blurb}</p>
              </div>
            </div>
          )}

          {JOURNEY.map((s, i) => s.act === a && (
            <div key={s.title} data-jstep={i} data-cam={`j${i}`} data-act={a} className="mx-auto flex min-h-[32svh] max-w-[1560px] items-start px-6 pb-8 pt-4 md:min-h-[88vh] md:items-center md:px-14 md:pb-0 md:pt-0">
              <div className={`max-w-[34rem] transition-opacity duration-700 ${step === i ? "opacity-100" : "md:opacity-30"}`}>
                <p className="flex items-start gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-lime">
                  <span className="mt-[0.7em] h-px w-10 shrink-0 bg-current" /> {act.name} · {s.when}
                </p>
                <p className="mt-5 font-display text-[5rem] leading-none text-lime md:text-[8rem]">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 text-4xl leading-tight md:text-6xl">{s.title}</h3>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-lime/90 md:text-xl">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      ))}

      <div data-cam="j8" data-act={2} className="mx-auto flex max-w-[1560px] justify-center px-6 pb-16 pt-2 md:justify-start md:px-14 md:pb-28">
        <Link href="/register" className="lp-btn lp-btn-lg w-full md:w-auto">Start your journey</Link>
      </div>
    </section>
  );
}
