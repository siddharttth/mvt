"use client";

import createGlobe from "cobe";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ACTS, DELHI, HOME_CITY, JOURNEY, type LatLng } from "./data";
import Reveal from "./Reveal";

const NAVY_HEX = "#123458";
const LIME_HEX = "#E6EEC9";
const LIME: [number, number, number] = [0.9, 0.933, 0.788];
const NAVY: [number, number, number] = [0.07, 0.204, 0.345];
const TEAL: [number, number, number] = [0.208, 0.522, 0.557];
const SKY: [number, number, number] = [0.72, 0.9, 0.82];

const focus = ([lat, lng]: LatLng): [number, number] => [Math.PI - ((lng * Math.PI) / 180 - Math.PI / 2), ((lat * Math.PI) / 180) * 0.85];
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

// Which first step each act starts on.
const ACT_START = ACTS.map((_, a) => JOURNEY.findIndex((s) => s.act === a));

// The camera for each step: the whole world, or zoomed in on India.
const zoomed = (step: number) => step >= 3 && step <= 6;

export default function Journey() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [view, setView] = useState({ act: 0, step: -1 });
  const live = useRef({ act: 0, step: -1, since: 0 });

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-jstep]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          const v = { act: Number(el.dataset.jact), step: Number(el.dataset.jstep) };
          live.current = { ...v, since: performance.now() };
          setView(v);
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
    let w = 0;
    const globeView = focus([38, 36]);
    const cam = { phi: globeView[0], theta: globeView[1], flat: 0, scale: 1, ox: 0, oy: 0, dark: 0 };

    const build = () => {
      globe?.destroy();
      w = canvas.offsetWidth;
      if (!w) return;
      try {
        globe = createGlobe(canvas, {
          devicePixelRatio: dpr, width: w, height: w / 2, phi: cam.phi, theta: cam.theta,
          dark: 0.7, diffuse: 1.6, mapSamples: 16000, mapBrightness: 13, mapBaseBrightness: 0.05,
          baseColor: [0.14, 0.4, 0.58], markerColor: LIME, glowColor: [0.55, 0.72, 0.62],
          arcColor: SKY, arcWidth: 0.5, arcHeight: 0.32, markerElevation: 0.01, scale: 1, markers: [], arcs: [],
        });
      } catch { /* no WebGL: the text still works */ }
    };
    build();

    let last = performance.now();
    const frame = (now: number) => {
      const { act, step, since } = live.current;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const k = reduce ? 1 : 1 - Math.exp(-dt * 3);
      const flatT = step >= 0 ? 1 : 0;
      const zoomT = zoomed(step) ? 2.3 : 1;
      cam.flat += (flatT - cam.flat) * k;
      cam.scale += (zoomT - cam.scale) * k;
      cam.dark += ((act === 1 ? 1 : 0) - cam.dark) * k;
      // when zoomed, shift the map so India sits in the middle of the canvas
      const tox = zoomed(step) ? -0.283 * w : 0;
      const toy = zoomed(step) ? 0.2 * w : 0;
      cam.ox += (tox - cam.ox) * k;
      cam.oy += (toy - cam.oy) * k;
      if (cam.flat < 0.5 && step < 0) {
        cam.phi += 0.002;
      } else {
        cam.phi += wrap(globeView[0] - cam.phi) * k;
      }

      const dark = cam.dark > 0.5;
      const drawn = reduce ? 1 : ease(clamp01((now - since - 500) / 1800));
      const pulse = reduce ? 0 : 0.5 + 0.5 * Math.sin(now * 0.004);
      const arcCol = dark ? SKY : TEAL;

      const out = { from: HOME_CITY.loc, to: DELHI, color: arcCol };
      const back = { from: DELHI, to: HOME_CITY.loc, color: dark ? LIME : NAVY };
      const arcs = [];
      if (step === 1 || step === 2) arcs.push({ from: DELHI, to: HOME_CITY.loc, color: arcCol, progress: step === 1 ? drawn : 1 });
      if (step === 3) arcs.push({ ...out, progress: drawn });
      if (step >= 4 && step <= 6) arcs.push({ ...out, progress: 1 });
      if (step === 7) arcs.push({ ...out, progress: 1 }, { ...back, progress: drawn });
      if (step === 8) arcs.push({ ...out, progress: 1 }, { ...back, progress: 1 });

      const mk = dark ? LIME : NAVY;
      const markers = [
        { location: HOME_CITY.loc, size: 0.05 + (step < 3 || step >= 8 ? pulse * 0.03 : 0), color: mk },
        { location: DELHI, size: 0.05 + (step >= 3 && step <= 7 ? pulse * 0.04 : 0), color: dark ? SKY : TEAL },
      ];

      globe?.update({
        phi: cam.phi, theta: cam.theta * (1 - cam.flat), flatten: cam.flat, scale: cam.scale, offset: [cam.ox, cam.oy],
        dark: cam.flat > 0.5 ? (dark ? 0.55 : 0) : 0.7,
        mapBrightness: cam.flat > 0.5 ? (dark ? 34 : 13) : 13,
        baseColor: cam.flat > 0.5 ? (dark ? NAVY : [0.81, 0.85, 0.72]) : [0.14, 0.4, 0.58], glowColor: cam.flat > 0.5 ? (dark ? NAVY : [0.81, 0.85, 0.72]) : [0.55, 0.72, 0.62],
        markerColor: mk, arcColor: arcCol, arcs, markers,
      });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const ro = new ResizeObserver(() => { if (Math.abs(canvas.offsetWidth - w) > 2) build(); });
    ro.observe(canvas);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); globe?.destroy(); };
  }, []);

  const dark = view.act === 1;
  const text = dark ? "text-lime" : "text-navy";
  const sub = dark ? "text-lime/75" : "text-navy/75";
  const accent = dark ? "text-sky" : "text-teal";

  return (
    <section id="journey" className="relative">
      {/* The map stays put; the colour of the whole stage changes with the act. */}
      <div
        className="pointer-events-none sticky top-0 z-0 h-screen overflow-hidden transition-colors duration-1000"
        style={{ backgroundColor: dark ? NAVY_HEX : LIME_HEX }}
      >
        <div className="absolute left-1/2 top-[9vh] w-[100vw] -translate-x-1/2 md:left-auto md:right-[-3vw] md:top-1/2 md:w-[min(64vw,150vh)] md:-translate-x-0 md:-translate-y-1/2">
          <canvas ref={canvasRef} className="aspect-[2/1] w-full [mask-image:radial-gradient(ellipse_at_center,#000_52%,transparent_74%)]" aria-hidden />
        </div>
      </div>

      <div className={`relative z-10 -mt-[100vh] transition-colors duration-700 ${text}`}>
        {/* Intro */}
        <div data-jstep={-1} data-jact={0} className="mx-auto flex min-h-screen max-w-[1560px] items-start px-6 pt-[46vh] md:items-center md:px-14 md:pt-0">
          <Reveal className="max-w-[40rem]">
            <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-teal"><span className="h-px w-10 bg-teal" /> How it works</p>
            <h2 className="mt-4 text-[3.4rem] leading-[1] md:text-[6rem]">From your first message to <em>your flight home.</em></h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-navy/75 md:text-xl">
              Nine steps in three acts, all in one place. You arrange your own flights and travel documents; we tell you exactly what to book and when.
            </p>
          </Reveal>
        </div>

        {ACTS.map((act, a) => (
          <div key={act.name}>
            {/* Act opener (the first act opens with the intro above) */}
            {a > 0 && (
              <div data-jstep={ACT_START[a] - 1} data-jact={a} className="mx-auto flex min-h-[80vh] max-w-[1560px] items-start px-6 pt-[46vh] md:items-center md:px-14 md:pt-0">
                <div className="max-w-[40rem]">
                  <p className={`font-display text-[7rem] leading-none md:text-[11rem] ${accent}`}>{act.roman}</p>
                  <h3 className="mt-2 text-5xl md:text-7xl">{act.name}</h3>
                  <p className={`mt-3 text-lg md:text-xl ${sub}`}>{act.blurb}</p>
                </div>
              </div>
            )}

            {JOURNEY.map((s, i) => s.act === a && (
              <div key={s.title} data-jstep={i} data-jact={a} className="mx-auto flex min-h-[88vh] max-w-[1560px] items-start px-6 pt-[46vh] md:items-center md:px-14 md:pt-0">
                <div className={`max-w-[34rem] transition-opacity duration-700 ${view.step === i ? "opacity-100" : "opacity-25"}`}>
                  <p className={`flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] ${accent}`}>
                    <span className="h-px w-10 bg-current" /> {act.name} · {s.when}
                  </p>
                  <p className={`mt-5 font-display text-[5rem] leading-none md:text-[8rem] ${accent}`}>{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-1 text-4xl leading-tight md:text-6xl">{s.title}</h3>
                  <p className={`mt-4 max-w-md text-lg leading-relaxed md:text-xl ${sub}`}>{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        ))}

        <div className="mx-auto flex max-w-[1560px] justify-start px-6 pb-28 md:px-14">
          <Link href="/register" className="lp-btn lp-btn-lg">Start your journey</Link>
        </div>
      </div>
    </section>
  );
}
