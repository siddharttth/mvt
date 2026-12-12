"use client";

import Link from "next/link";
import Image from "next/image";
import createGlobe from "cobe";
import { useEffect, useRef, useState } from "react";
import { DELHI, HOSPITAL_CITIES, STORIES, type LatLng } from "./data";
import CountUp from "./CountUp";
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
        <div className="absolute left-1/2 top-[7vh] w-[94vw] -translate-x-1/2 md:left-auto md:right-[-3vw] md:top-1/2 md:w-[min(100vh,58vw)] md:-translate-x-0 md:-translate-y-1/2">
          <div className={`relative aspect-square ${step === FINALE ? "lp-heartbeat" : ""}`}>
            <Ring part="back" />
            {fallback ? (
              <Image src="/logo/logo-curavia-mark.png" alt="" fill sizes="60vw" className="object-contain" priority />
            ) : (
              <canvas ref={canvasRef} className="absolute inset-[9%] h-[82%] w-[82%]" aria-hidden />
            )}
            <Ring part="front" />
          </div>
        </div>
      </div>

      <div className="relative z-10 -mt-[100vh]">
        {/* 0. Hero */}
        <section data-step="0" className="mx-auto flex min-h-screen max-w-6xl items-start px-5 pt-[52vh] md:items-center md:pt-0">
          <div className="max-w-xl">
            <p className="font-display text-3xl text-teal md:text-4xl"><Hello /></p>
            <h1 className="mt-3 font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight md:text-6xl">
              Treatment in India. Someone with you every step.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-navy/80">
              We compare hospital quotes for you, then look after your whole stay: airport pickup, hotel, hospital and flight home. You can see every step, live.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href="/register" className="lp-btn">Share your case</Link>
              <a href="#journey" className="lp-link">See how it works</a>
            </div>
            <p className="mt-14 flex items-center gap-3 text-sm text-navy/60">
              <span className="lp-scrollcue" /> Scroll to see where our patients come from
            </p>
          </div>
        </section>

        {/* 1..n. One country at a time */}
        {STORIES.map((s, i) => (
          <section key={s.id} data-step={i + 1} className="mx-auto flex min-h-[92vh] max-w-6xl items-start px-5 pt-[52vh] md:items-center md:pt-0">
            <div className={`max-w-md border-l-2 border-sky pl-6 ${dim(i + 1)}`}>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal">
                {String(i + 1).padStart(2, "0")} · {s.country}
              </p>
              <h2 dir={s.rtl ? "rtl" : "ltr"} className="mt-2 text-left font-display text-6xl font-semibold tracking-tight md:text-7xl">{s.hello}</h2>
              <p className="mt-1 text-sm text-navy/60">“Welcome” in {s.language}</p>
              <p className="mt-6 text-lg leading-relaxed text-navy/85">{s.line}</p>
              {s.patients && (
                <p className="mt-6 text-navy/80">
                  <CountUp to={s.patients} className="font-display text-4xl font-semibold text-navy" />
                  <span className="mt-1 block text-sm">people travelled from {s.country} to India for treatment in 2025</span>
                </p>
              )}
            </div>
          </section>
        ))}

        {/* Finale: landing in India */}
        <section data-step={FINALE} className="mx-auto flex min-h-screen max-w-6xl items-start px-5 pt-[52vh] md:items-center md:pt-0">
          <div className={`max-w-md border-l-2 border-sky pl-6 ${dim(FINALE)}`}>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal">Then you land</p>
            <h2 className="mt-2 font-display text-6xl font-semibold tracking-tight md:text-7xl">India.</h2>
            <p className="mt-6 text-lg leading-relaxed text-navy/85">
              Partner hospitals in Delhi, Gurugram, Mumbai and Pune. We match your case to the best fit, and from the moment you land, you are not on your own.
            </p>
            <Link href="/register" className="lp-btn mt-8">Start your case</Link>
          </div>
        </section>
      </div>
    </div>
  );
}

// The stethoscope tubing from the logo, wrapped around the globe: one half passes behind, one in front.
function Ring({ part }: { part: "back" | "front" }) {
  const d = part === "back" ? "M 3 50 A 47 17 0 0 1 97 50" : "M 97 50 A 47 17 0 0 1 3 50";
  return (
    <svg viewBox="0 0 100 100" className={`pointer-events-none absolute inset-0 h-full w-full ${part === "back" ? "z-0" : "z-20"}`} aria-hidden>
      <g transform="rotate(-24 50 50)">
        <path d={d} fill="none" stroke="#4E8D9C" strokeWidth="2.2" strokeLinecap="round" />
        <path d={d} fill="none" stroke="#bfe3d6" strokeWidth="0.5" strokeLinecap="round" transform="translate(0 -0.5)" opacity="0.9" />
        {part === "front" && (
          <g className="lp-chest">
            <circle cx="50" cy="67" r="3.6" fill="#dfe7e6" stroke="#123458" strokeWidth="0.7" />
            <circle cx="50" cy="67" r="1.1" fill="#123458" />
          </g>
        )}
      </g>
    </svg>
  );
}
