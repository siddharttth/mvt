"use client";

// ONE globe for the whole landing page, driven entirely by scroll position.
//
// Every section marks itself with data-cam. Each of those is a keyframe of the globe (where it sits, how
// open it is, how many routes are drawn...). We find the two keyframes either side of the middle of the
// screen and blend between them, with a short "dwell" at each so text is read against a settled map.
// Nothing here is triggered or timed, so scrolling back plays the whole thing in reverse.

import createGlobe from "cobe";
import { useEffect, useRef } from "react";
import { DELHI, HOSPITAL_CITIES, STORIES, type LatLng } from "./data";

const LIME_RGB = [230, 238, 201];
const NAVY_RGB = [18, 52, 88];
const DEEP_RGB = [9, 36, 64];
const LIME: [number, number, number] = [0.9, 0.933, 0.788];
const SKY: [number, number, number] = [0.72, 0.9, 0.82];
const ROUTE: [number, number, number] = [0.42, 0.74, 0.8]; // the routes in: calmer than the lime way home
const HOMES = STORIES.map((s) => s.loc); // Toronto, New York, London

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const smoother = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const wrapDeg = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;
const mix = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t);
const toAngles = (lat: number, lng: number): [number, number] => [Math.PI - ((lng * Math.PI) / 180 - Math.PI / 2), ((lat * Math.PI) / 180) * 0.85];

// Everything that can change is a number, so any two keyframes can be blended.
type S = {
  lat: number; lng: number; spinW: number; // where the globe looks; spinW=1 means "slowly rotating on its own"
  flat: number; // 0 globe .. 1 flat map
  D: number; cx: number; cy: number; // globe diameter and centre in px (while still a ball)
  zoom: number; india: number; // flat-map zoom, and how far we are into the India close-up
  alpha: number; bgT: number; deep: number; overlay: number; // page look
  g: number; ret: number; fly: number; pulse: number; land: number; // routes: drawn one by one (0..3)
};
const KEYS = ["lat", "lng", "spinW", "flat", "D", "cx", "cy", "zoom", "india", "alpha", "bgT", "deep", "overlay", "g", "ret", "fly", "pulse", "land"] as const;

function keyframe(key: string, act: number, vw: number, vh: number): S {
  const m = vw < 768;
  const side = m ? { D: 0.92 * vw, cx: 0.5 * vw, cy: 0.27 * vh } : { D: 0.74 * vh, cx: 0.73 * vw, cy: 0.5 * vh };
  const big = { D: (m ? 1.5 : 1.9) * vh, cx: 0.5 * vw, cy: 0.5 * vh };
  const base: S = { lat: 20, lng: 79, spinW: 0, flat: 0, ...side, zoom: 1.45, india: 0, alpha: 1, bgT: 0, deep: 0, overlay: 0, g: 0, ret: 0, fly: 0, pulse: 0, land: 0 };
  if (key === "hero") return { ...base, lat: 20, lng: 60, spinW: 1, pulse: 1 };
  if (key.startsWith("s")) {
    const i = Number(key.slice(1));
    return { ...base, lat: STORIES[i - 1].loc[0], lng: STORIES[i - 1].loc[1], g: i };
  }
  if (key === "land") return { ...base, g: 3, land: 1 };
  if (key === "numbers") return { ...base, ...big, alpha: 0.16, g: 3 };
  if (key === "end") return { ...base, ...big, alpha: 0, g: 3 };
  const step = Number(key.slice(1));
  const journey = { ...base, ...big, lat: 38, lng: 36, bgT: 1, g: 3, deep: act === 1 ? 1 : 0 };
  if (step < 0) return { ...journey, overlay: 0.7 };
  const inIndia = act === 1 && step >= 3 && step <= 6;
  return {
    ...journey, flat: 1, overlay: 1,
    india: inIndia ? 1 : 0,
    fly: step === 3 ? 1 : 0,
    ret: step >= 8 ? 3 : step === 7 ? 1.5 : 0, // the way home is drawn city by city
  };
}

export default function WorldStage() {
  const bgRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current, wrap_ = wrapRef.current, bg = bgRef.current, shade = shadeRef.current;
    if (!canvas || !wrap_ || !bg || !shade) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    let globe: ReturnType<typeof createGlobe> | null = null;
    let raf = 0, W = 0, H = 0;
    let anchors: HTMLElement[] = [];
    const collect = () => { anchors = Array.from(document.querySelectorAll<HTMLElement>("[data-cam]")); };
    collect();
    const retry = window.setTimeout(collect, 600);

    // current (smoothed) state
    const cam: S & { phi: number; theta: number; spin: number } = {
      ...keyframe("hero", 0, window.innerWidth, window.innerHeight), phi: 0, theta: 0.25, spin: toAngles(20, 60)[0],
    };
    cam.phi = cam.spin;

    const build = () => {
      globe?.destroy();
      W = canvas.offsetWidth; H = canvas.offsetHeight;
      if (!W || !H) return;
      try {
        globe = createGlobe(canvas, {
          devicePixelRatio: dpr, width: W, height: H, phi: cam.phi, theta: cam.theta,
          dark: 0.7, diffuse: 1.6, mapSamples: 16000, mapBrightness: 13, mapBaseBrightness: 0.05,
          baseColor: [0.14, 0.4, 0.58], markerColor: LIME, glowColor: [0.55, 0.72, 0.62],
          arcColor: ROUTE, arcWidth: 0.5, arcHeight: 0.32, markerElevation: 0.01, scale: 1, markers: [], arcs: [],
        });
      } catch { /* no WebGL: the page still reads on its plain background */ }
    };
    build();

    let last = performance.now();
    const frame = (now: number) => {
      const vw = window.innerWidth, vh = window.innerHeight;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;

      // ---- 1. which two keyframes are we between, and how far? (pure function of scroll)
      const fy = window.scrollY + vh * 0.5;
      let a: HTMLElement | null = null, b: HTMLElement | null = null, ya = 0, yb = 0;
      for (const el of anchors) {
        const r = el.getBoundingClientRect();
        const y = r.top + window.scrollY + r.height / 2;
        if (y <= fy) { a = el; ya = y; } else { b = el; yb = y; break; }
      }
      const first = anchors[0];
      const A = a ?? first ?? null, B = b ?? a ?? null;
      let target: S;
      if (!A || !B) target = keyframe("hero", 0, vw, vh);
      else {
        const sa = keyframe(A.dataset.cam!, Number(A.dataset.act ?? 0), vw, vh);
        const sb = keyframe(B.dataset.cam!, Number(B.dataset.act ?? 0), vw, vh);
        const raw = a && b ? clamp01((fy - ya) / Math.max(1, yb - ya)) : 0;
        const t = smoother(clamp01((raw - 0.14) / 0.72)); // dwell near each section, glide in between
        target = { ...sa };
        for (const k of KEYS) target[k] = sa[k] + (sb[k] - sa[k]) * t;
        target.lng = sa.lng + wrapDeg(sb.lng - sa.lng) * t;
      }

      // ---- 2. smooth it a touch so trackpad jitter never reaches the screen
      const k = reduce ? 1 : 1 - Math.exp(-dt * 9);
      for (const key of KEYS) if (key !== "lng") cam[key] += (target[key] - cam[key]) * k;
      cam.lng += wrapDeg(target.lng - cam.lng) * k; // longitude takes the short way round
      if (!reduce) cam.spin += 0.0026;
      const f = toAngles(cam.lat, cam.lng);
      cam.phi = f[0] + wrap(cam.spin - f[0]) * cam.spinW;
      cam.theta = f[1] + (0.25 - f[1]) * cam.spinW;

      // ---- 3. draw
      const ocean = mix(NAVY_RGB, DEEP_RGB, cam.deep);
      const bgc = mix(LIME_RGB, ocean, cam.bgT);
      const css = `rgb(${bgc.map(Math.round).join(",")})`;
      bg.style.background = css;
      shade.style.background = vw < 768
        ? `linear-gradient(180deg, transparent 0%, transparent 30%, ${css} 52%, ${css} 100%)`
        : `linear-gradient(90deg, ${css} 0%, ${css} 22%, transparent 62%)`;
      shade.style.opacity = String(cam.overlay);

      const flat = clamp01(cam.flat);
      const globeScale = cam.D / H;
      const scale = globeScale + (cam.zoom * (1 + cam.india * 1.3) - globeScale) * flat;
      const tx = (cam.cx - vw / 2) * (1 - flat), ty = (cam.cy - vh / 2) * (1 - flat);
      const zoomNow = cam.zoom * (1 + cam.india * 1.3);
      // India is parked clear of the text: right of centre on desktop, upper middle on a phone
      const mob = vw < 768;
      const inX = -0.123 * zoomNow * W + (((mob ? 0.5 : 0.66) - 0.4) * vw) / 0.735 + (mob ? 0.132 * W : 0);
      const inY = 0.087 * zoomNow * W + (((mob ? 0.3 : 0.5) - 0.61) * vh) / 0.72 + (mob ? 0.05 * W : 0);
      const ox = flat * ((0.2 * (1 - cam.india)) * W + inX * cam.india);
      const oy = flat * cam.india * inY;
      wrap_.style.transform = `translate3d(calc(-50% + ${tx}px), calc(-50% + ${ty}px), 0)`;
      wrap_.style.opacity = String(clamp01(cam.alpha));

      const drawn = (v: number, i: number) => ease(clamp01(v - i));
      const pulse = reduce ? 0 : 0.5 + 0.5 * Math.sin(now * 0.004);
      const arcs: { from: LatLng; to: LatLng; color?: [number, number, number]; progress: number | [number, number] }[] = [];
      const markers: { location: LatLng; size: number; color: [number, number, number] }[] = [];

      HOMES.forEach((h, i) => {
        // the route from each city is drawn in turn as you scroll: Toronto, then New York, then London
        arcs.push({ from: h, to: DELHI, progress: drawn(cam.g, i) });
        // hero: a pulse of light keeps travelling in from every city
        if (cam.pulse > 0.4 && !reduce) {
          const p = ((now * 0.00028 + i * 0.33) % 1) * 1.4;
          arcs.push({ from: h, to: DELHI, progress: [clamp01(p - 0.4), clamp01(p)] });
        }
        // act II: the flight in, a bright run along each route
        if (cam.fly > 0.3 && !reduce) {
          const p = ((now * 0.00035 + i * 0.3) % 1) * 1.3;
          arcs.push({ from: h, to: DELHI, color: LIME, progress: [clamp01(p - 0.3), clamp01(p)] });
        }
        // act III: and the way home, again one city at a time
        if (cam.ret > 0.01) arcs.push({ from: DELHI, to: h, color: LIME, progress: drawn(cam.ret, i) });

        const near = clamp01(1 - Math.abs(cam.g - (i + 1))); // the city we are "on" swells
        markers.push({ location: h, size: 0.035 + 0.035 * near + (cam.flat > 0.5 ? 0.015 : 0), color: LIME });
      });
      markers.push({ location: DELHI, size: 0.07 + pulse * 0.03 * Math.max(cam.land, cam.fly), color: SKY });
      HOSPITAL_CITIES.forEach((c) => markers.push({ location: c, size: 0.025 + cam.land * (0.02 + pulse * 0.02), color: SKY }));

      const mixc = (x: number[], y: number[]) => mix(x, y, flat) as [number, number, number];
      const oceanN = ocean.map((v) => v / 255) as [number, number, number];
      globe?.update({
        phi: cam.phi, theta: cam.theta * (1 - flat), flatten: flat, scale, offset: [ox, oy],
        dark: 0.7 - flat * 0.15, mapBrightness: 13 + flat * 30,
        baseColor: mixc([0.14, 0.4, 0.58], oceanN), glowColor: mixc([0.55, 0.72, 0.62], oceanN),
        arcs, markers,
      });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const ro = new ResizeObserver(() => { if (Math.abs(canvas.offsetWidth - W) > 2 || Math.abs(canvas.offsetHeight - H) > 2) build(); });
    ro.observe(canvas);
    return () => { cancelAnimationFrame(raf); window.clearTimeout(retry); ro.disconnect(); globe?.destroy(); };
  }, []);

  return (
    <div ref={bgRef} aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden" style={{ background: "rgb(230,238,201)" }}>
      {/* a 2:1 canvas that always covers the screen, so the unrolled map fills it */}
      <div ref={wrapRef} className="absolute left-1/2 top-1/2 will-change-transform" style={{ width: "max(100vw, 200vh)", aspectRatio: "2 / 1" }}>
        <canvas ref={canvasRef} className="h-full w-full" />
      </div>
      <div ref={shadeRef} className="absolute inset-0" style={{ opacity: 0 }} />
    </div>
  );
}
