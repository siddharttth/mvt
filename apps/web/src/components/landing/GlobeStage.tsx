"use client";

import Link from "next/link";
import Image from "next/image";
import createGlobe from "cobe";
import { useEffect, useRef, useState } from "react";
import { DELHI, HOSPITAL_CITIES, STORIES, type Compare, type LatLng } from "./data";
import Hello from "./Hello";

const INDIA_VIEW: LatLng = [20, 79];
const FINALE = STORIES.length + 1; // step index of the "you land in India" section

// cobe takes [lat, lng]; these turn a place into the rotation that faces it.
const focus = ([lat, lng]: LatLng): [number, number] => [Math.PI - ((lng * Math.PI) / 180 - Math.PI / 2), ((lat * Math.PI) / 180) * 0.85];
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

const LIME: [number, number, number] = [0.9, 0.933, 0.788]; // #E6EEC9
const ARC: [number, number, number] = [0.72, 0.9, 0.82];

export default function GlobeStage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState(0);
  const [fallback, setFallback] = useState(false);
  const live = useRef({ step: 0, since: 0 });

  // Which section is in the middle of the screen decides where the globe looks.
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-step]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const n = Number((e.target as HTMLElement).dataset.step);
          live.current = { step: n, since: performance.now() };
          setStep(n);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let globe: ReturnType<typeof createGlobe> | null = null;
    let raf = 0;
    let size = 0;
    const pos = { phi: focus(INDIA_VIEW)[0] - (reduce ? 0 : 1.3), theta: 0.25 };

    const build = () => {
      globe?.destroy();
      size = canvas.offsetWidth;
      if (!size) return;
      try {
        globe = createGlobe(canvas, {
          devicePixelRatio: dpr,
          width: size,
          height: size,
          phi: pos.phi,
          theta: pos.theta,
          dark: 0.7,
          diffuse: 1.6,
          mapSamples: 16000,
          mapBrightness: 13,
          mapBaseBrightness: 0.05,
          baseColor: [0.14, 0.4, 0.58],
          markerColor: LIME,
          glowColor: [0.55, 0.72, 0.62],
          arcColor: ARC,
          arcWidth: 0.5,
          arcHeight: 0.32,
          markerElevation: 0.01,
          scale: 1,
          markers: [],
          arcs: [],
        });
      } catch {
        setFallback(true);
      }
    };
    build();

    const frame = (now: number) => {
      const { step: s, since } = live.current;
      if (s === 0 && !reduce) {
        pos.phi += 0.0026;
        pos.theta += (0.25 - pos.theta) * 0.04;
      } else {
        const to = focus(s === 0 || s === FINALE ? INDIA_VIEW : STORIES[s - 1].loc);
        const k = reduce ? 1 : 0.045;
        pos.phi += wrap(to[0] - pos.phi) * k;
        pos.theta += (to[1] - pos.theta) * k;
      }

      const drawn = reduce ? 1 : ease(clamp01((now - since - 700) / 1500));
      const arcs = STORIES.map((st, i) => {
        if (s === 0) {
          // Hero: a pulse of light keeps travelling from every country to India.
          const p = reduce ? 1 : ((now * 0.00028 + i * 0.2) % 1) * 1.4;
          return { from: st.loc, to: DELHI, progress: reduce ? 1 : ([clamp01(p - 0.4), clamp01(p)] as [number, number]) };
        }
        if (s === FINALE) return { from: st.loc, to: DELHI, progress: 1 };
        if (i === s - 1) return { from: st.loc, to: DELHI, progress: drawn };
        return { from: st.loc, to: DELHI, progress: i < s - 1 ? 1 : 0 };
      });

      const pulse = s === FINALE && !reduce ? 0.5 + 0.5 * Math.sin(now * 0.004) : 0;
      const markers = [
        ...STORIES.map((st, i) => ({ location: st.loc, size: i === s - 1 ? 0.07 : 0.035, color: LIME })),
        { location: DELHI, size: 0.07 + pulse * 0.03, color: ARC },
        ...HOSPITAL_CITIES.map((c) => ({ location: c, size: s === FINALE ? 0.045 + pulse * 0.02 : 0.025, color: ARC })),
      ];

      globe?.update({ phi: pos.phi, theta: pos.theta, arcs, markers });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const ro = new ResizeObserver(() => {
      if (Math.abs(canvas.offsetWidth - size) > 2) build();
    });
    ro.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      globe?.destroy();
    };
  }, []);

  const dim = (n: number) => `transition-opacity duration-700 ${step === n ? "opacity-100" : "opacity-25"}`;

  return (
    <div id="top" className="relative">
      {/* The globe stays put while the text scrolls past it. */}
      <div className="pointer-events-none sticky top-0 z-0 h-screen overflow-hidden">
        <div className="absolute left-1/2 top-[12vh] w-[94vw] -translate-x-1/2 md:left-auto md:right-[-1vw] md:top-[54%] md:w-[min(90vh,52vw)] md:-translate-x-0 md:-translate-y-1/2">
          <div className={`relative aspect-square ${step === FINALE ? "lp-heartbeat" : ""}`}>
            <Stethoscope part="back" />
            {fallback ? (
              <Image src="/logo/logo-curavia-mark.png" alt="" fill sizes="60vw" className="object-contain" priority />
            ) : (
              <canvas ref={canvasRef} className="absolute inset-[9%] h-[82%] w-[82%]" aria-hidden />
            )}
            <Stethoscope part="front" />
          </div>
        </div>
      </div>

      <div className="relative z-10 -mt-[100vh]">
        {/* 0. Hero */}
        <section data-step="0" className="relative mx-auto flex min-h-screen max-w-[1560px] items-start px-6 pt-[58vh] md:items-center md:px-14 md:pt-0">
          <div className="max-w-[44rem] md:pb-24">
            <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-teal">
              <span className="h-px w-10 bg-teal" /> Flying in from <Hello />
            </p>
            <h1 className="mt-5 text-[3.3rem] leading-[0.98] md:text-[6.4rem]">
              Treatment in India. Someone with you <em>every step.</em>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-navy/80 md:text-xl">
              We compare hospital quotes for you, then look after your whole stay: airport pickup, hotel, hospital and the flight home. You can see every step, live.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href="/register" className="lp-btn lp-btn-lg">Share your case</Link>
              <a href="#journey" className="lp-link">See how it works</a>
            </div>
          </div>

          {/* Price comparison across the foot of the hero */}
          <div className="absolute bottom-8 left-6 hidden w-[56%] grid-cols-3 gap-8 border-t border-navy/20 pt-5 md:left-14 md:grid">
            <HeroFact label="Knee replacement" a="US $30,000–50,000" b="India $5,000–10,000" />
            <HeroFact label="Heart bypass" a="UK $25,000–40,000" b="India $6,000–12,000" />
            <HeroFact label="First hospital replies" a="Within 48–72 hours" b="Quote from 2–3 hospitals" />
            <p className="col-span-3 -mt-5 text-xs text-navy/50">Indicative price ranges, procedure only, before travel. Real prices come from the quotes your hospitals send.</p>
          </div>
        </section>

        {/* One country at a time */}
        {STORIES.map((s, i) => (
          <section key={s.id} data-step={i + 1} className="mx-auto flex min-h-screen max-w-[1560px] items-start px-6 pt-[58vh] md:items-center md:px-14 md:pt-0">
            <div className={`w-full max-w-[36rem] ${dim(i + 1)}`}>
              <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-teal">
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
        <section data-step={FINALE} className="mx-auto flex min-h-screen max-w-[1560px] items-start px-6 pt-[58vh] md:items-center md:px-14 md:pt-0">
          <div className={`max-w-[36rem] ${dim(FINALE)}`}>
            <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-teal">
              <span className="h-px w-10 bg-teal" /> Then you land
            </p>
            <h2 className="mt-4 text-[3.6rem] leading-[1] md:text-[6rem]">India. <em>We have you.</em></h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-navy/80 md:text-xl">
              Partner hospitals in Delhi, Gurugram, Mumbai and Pune. We match your case to the best fit, and from the moment you land you are not on your own.
            </p>
            <Link href="/register" className="lp-btn lp-btn-lg mt-9">Start your case</Link>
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
      <p className="mt-1 font-display text-xl text-navy/60 line-through decoration-navy/30 decoration-1">{a}</p>
      <p className="font-display text-2xl text-teal">{b}</p>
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

// A stethoscope drawn around the globe, like the logo: ear tips and metal tubes at the top, a Y,
// rubber tubing looping round the globe (one run passes behind it), and the chest piece resting on it.
function Stethoscope({ part }: { part: "back" | "front" }) {
  const tube = { fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (part === "back") {
    return (
      <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 z-0 h-full w-full" aria-hidden>
        {/* the loop that runs behind the globe */}
        <path d="M64 34 C 46 20, 12 28, 7 56" stroke="#4E8D9C" strokeWidth="2.4" {...tube} />
        <path d="M64 34 C 46 20, 12 28, 7 56" stroke="#bfe3d6" strokeWidth="0.5" {...tube} transform="translate(0.3 -0.5)" opacity="0.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 z-20 h-full w-full" aria-hidden>
      {/* metal binaural tubes and ear tips */}
      <path d="M56 3 C 53 16, 58 28, 64 34" stroke="#aab7bd" strokeWidth="1.5" {...tube} />
      <path d="M73 5 C 75 18, 70 28, 64 34" stroke="#aab7bd" strokeWidth="1.5" {...tube} />
      <path d="M56 3 C 53 16, 58 28, 64 34" stroke="#e8eef0" strokeWidth="0.4" {...tube} transform="translate(-0.3 0)" />
      <ellipse cx="55.6" cy="2.6" rx="2.1" ry="1.5" fill="#bcd7a8" stroke="#6f9a5a" strokeWidth="0.4" transform="rotate(-24 55.6 2.6)" />
      <ellipse cx="73.4" cy="4.6" rx="2.1" ry="1.5" fill="#bcd7a8" stroke="#6f9a5a" strokeWidth="0.4" transform="rotate(20 73.4 4.6)" />
      <circle cx="64" cy="34.5" r="1.7" fill="#4E8D9C" />

      {/* rubber tubing round the right and bottom of the globe, ending at the chest piece */}
      <path d="M64 34 C 84 38, 98 54, 91 69 C 85 82, 66 88, 52 83" stroke="#4E8D9C" strokeWidth="2.4" {...tube} />
      <path d="M64 34 C 84 38, 98 54, 91 69 C 85 82, 66 88, 52 83" stroke="#bfe3d6" strokeWidth="0.5" {...tube} transform="translate(0.3 -0.5)" opacity="0.8" />
      {/* the loop returning from behind the globe on the left */}
      <path d="M7 56 C 5 76, 24 90, 46 84" stroke="#4E8D9C" strokeWidth="2.4" {...tube} />
      <path d="M7 56 C 5 76, 24 90, 46 84" stroke="#bfe3d6" strokeWidth="0.5" {...tube} transform="translate(0.3 -0.5)" opacity="0.8" />

      {/* chest piece */}
      <g className="lp-chest">
        <rect x="45.5" y="81.2" width="5.5" height="3.2" rx="1.4" fill="#aab7bd" />
        <circle cx="49" cy="86.5" r="5" fill="#e3eaec" stroke="#123458" strokeWidth="0.8" />
        <circle cx="49" cy="86.5" r="3.4" fill="none" stroke="#9aa9b0" strokeWidth="0.5" />
        <circle cx="49" cy="86.5" r="1.2" fill="#123458" />
      </g>
    </svg>
  );
}
