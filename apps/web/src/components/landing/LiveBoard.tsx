"use client";
import { useEffect, useRef, useState } from "react";
import { BOARD } from "./data";

// What your trip timeline looks like, ticking in like an airport departures board.
export default function LiveBoard() {
  const ref = useRef<HTMLElement>(null);
  const [n, setN] = useState(BOARD.length);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.35 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!on || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setN((x) => (x >= BOARD.length + 3 ? 1 : x + 1)), 1500);
    return () => clearInterval(t);
  }, [on]);

  return (
    <section ref={ref} data-cam="j8" data-act={2} className="relative z-10 bg-navy text-lime">
      <div className="mx-auto grid max-w-[1560px] gap-14 px-6 md:px-14 py-28 md:grid-cols-5">
        <div className="md:col-span-2">
          <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-lime">
            <span className="lp-live" /> Live trip timeline
          </p>
          <h2 className="mt-3 font-display text-5xl leading-[1.02] md:text-7xl">You never have to wonder what happens next.</h2>
          <p className="mt-5 max-w-sm text-lg text-lime/90">Every pickup, appointment and update appears here as it is confirmed, for you and for your family back home.</p>
          <p className="mt-8 text-sm text-lime/70">An example of the timeline you will see.</p>
        </div>

        <ul className="md:col-span-3" aria-label="Example trip timeline">
          {BOARD.map((r, i) => {
            const show = i < n;
            const latest = i === n - 1 && n <= BOARD.length;
            return (
              <li
                key={r.time + r.what}
                className={`grid grid-cols-[4.2rem_1fr_auto] items-baseline gap-x-4 border-b border-lime/15 py-4 transition-all duration-700 ${show ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
              >
                <span className="font-display text-xl tabular-nums text-lime">{r.time}</span>
                <span>
                  <span className="block text-lg font-semibold">{r.what}</span>
                  <span className="text-sm text-lime/80">{r.detail}</span>
                </span>
                <span className={`flex items-center gap-2 text-sm font-semibold ${r.status === "Done" ? "text-lime" : "text-lime"}`}>
                  {latest && <span className="lp-live" />}
                  {r.status}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
