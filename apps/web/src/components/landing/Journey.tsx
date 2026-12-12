"use client";
import { useEffect, useRef, useState } from "react";
import { JOURNEY } from "./data";
import Reveal from "./Reveal";

// One line runs down the page and is drawn as you scroll. Each step lights up when the line reaches it.
export default function Journey() {
  const box = useRef<HTMLOListElement>(null);
  const [p, setP] = useState(0);
  const [tops, setTops] = useState<number[]>([]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const measure = () => setTops(Array.from(el.children).map((c) => (c as HTMLElement).offsetTop + 14));
    const update = () => {
      const r = el.getBoundingClientRect();
      setP(reduce ? 1 : Math.min(1, Math.max(0, (window.innerHeight * 0.62 - r.top) / r.height)));
    };
    measure(); update();
    let raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => { measure(); update(); });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const h = box.current?.offsetHeight ?? 1;
  const reached = (i: number) => tops[i] !== undefined && tops[i] <= p * h;

  return (
    <section id="journey" className="mx-auto max-w-5xl px-5 py-28">
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal">How it works</p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
          From your first message to your flight home.
        </h2>
        <p className="mt-5 max-w-xl text-lg text-navy/75">Eight steps, all in one place. You arrange your own flights and travel documents; we tell you exactly what to book and when.</p>
      </Reveal>

      <ol ref={box} className="relative mt-20">
        {/* the track, and the part of it already travelled */}
        <span className="absolute bottom-0 left-[11px] top-0 w-[3px] rounded bg-navy/10 md:left-1/2 md:-translate-x-1/2" />
        <span className="absolute left-[11px] top-0 w-[3px] rounded bg-teal md:left-1/2 md:-translate-x-1/2" style={{ height: `${p * 100}%` }} />
        {p > 0 && p < 1 && (
          <span className="lp-traveler absolute left-[11px] -translate-x-1/2 md:left-1/2" style={{ top: `${p * 100}%` }} />
        )}

        {JOURNEY.map((s, i) => {
          const right = i % 2 === 1;
          return (
            <li key={s.title} className="relative pb-16 last:pb-0">
              <span className={`absolute left-[11px] top-2 z-10 h-[15px] w-[15px] -translate-x-1/2 rounded-full border-2 transition-colors duration-500 md:left-1/2 ${reached(i) ? "border-teal bg-teal" : "border-navy/25 bg-lime"}`} />
              <Reveal className={`pl-12 md:w-1/2 md:pl-0 ${right ? "md:ml-[50%] md:pl-14" : "md:pr-14 md:text-right"}`}>
                <p className="text-sm font-semibold text-teal">{s.when}</p>
                <h3 className="mt-1 font-display text-2xl font-semibold md:text-3xl">{s.title}</h3>
                <p className="mt-2 text-navy/75">{s.text}</p>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
