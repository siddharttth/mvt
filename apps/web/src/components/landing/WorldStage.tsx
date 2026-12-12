"use client";

// ONE globe for the whole landing page. It is fixed behind everything and every section just says,
// through data-cam, where the ball should be: at the side while we talk about countries, dropping and
// growing past the numbers, then opening into a full-screen map for the journey.

import createGlobe from "cobe";
import { useEffect, useRef } from "react";
import { DELHI, HOSPITAL_CITIES, STORIES, type LatLng } from "./data";

const LIME_RGB: [number, number, number] = [230, 238, 201];
const NAVY_RGB: [number, number, number] = [18, 52, 88];
const DEEP_RGB: [number, number, number] = [9, 36, 64];
const LIME: [number, number, number] = [0.9, 0.933, 0.788];
const SKY: [number, number, number] = [0.72, 0.9, 0.82];

const focus = ([lat, lng]: LatLng): [number, number] => [Math.PI - ((lng * Math.PI) / 180 - Math.PI / 2), ((lat * Math.PI) / 180) * 0.85];
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const mix = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t);
const INDIA_VIEW: LatLng = [20, 79];

type Target = {
  flat: number; focus: LatLng; spin?: boolean;
  D: number; cx: number; cy: number; // globe diameter and centre in px
  zoom: number; alpha: number; bgT: number; overlay: number;
};

function target(key: string, act: number, vw: number, vh: number): Target {
  const m = vw < 768;
  const side = m ? { D: 0.92 * vw, cx: 0.5 * vw, cy: 0.27 * vh } : { D: 0.74 * vh, cx: 0.73 * vw, cy: 0.5 * vh };
  const big = { D: (m ? 1.5 : 1.9) * vh, cx: 0.5 * vw, cy: 0.5 * vh };
  const base = { flat: 0, zoom: 1, alpha: 1, bgT: 0, overlay: 0 };
  if (key === "hero") return { ...base, ...side, focus: [20, 60], spin: true };
  if (key.startsWith("s")) return { ...base, ...side, focus: STORIES[Number(key.slice(1)) - 1].loc };
  if (key === "land") return { ...base, ...side, focus: INDIA_VIEW };
  if (key === "numbers") return { ...base, ...big, focus: INDIA_VIEW, alpha: 0.16 };
  if (key === "end") return { ...base, ...big, focus: INDIA_VIEW, alpha: 0 };
  if (key.startsWith("j")) {
    const step = Number(key.slice(1));
    if (step < 0) return { ...base, ...big, focus: [38, 36], bgT: 1, overlay: 0.7 };
    const zoomIn = act === 1 && step >= 3 && step <= 6;
    // 1.45 makes the flat map overfill any screen shape (it only draws ~80% of its canvas); 2.3x on top of that frames India
    return { ...base, ...big, flat: 1, focus: [38, 36], zoom: zoomIn ? 1.45 * 2.3 : 1.45, bgT: 1, overlay: 1 };
  }
  return { ...base, ...side, focus: INDIA_VIEW };
}

export default function WorldStage() {
  const bgRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const live = useRef({ key: "hero", act: 0, since: 0 });

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-cam]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          live.current = { key: el.dataset.cam!, act: Number(el.dataset.act ?? 0), since: performance.now() };
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current, wrap_ = wrapRef.current, bg = bgRef.current, shade = shadeRef.current;
    if (!canvas || !wrap_ || !bg || !shade) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    let globe: ReturnType<typeof createGlobe> | null = null;
    let raf = 0, W = 0, H = 0;

    const start = focus([20, 60]);
    const cam = { phi: start[0], theta: 0.25, flat: 0, scale: 0.7, tx: 0, ty: 0, ox: 0, oy: 0, alpha: 1, bgT: 0, overlay: 0, deep: 0 };

    const build = () => {
      globe?.destroy();
      W = canvas.offsetWidth; H = canvas.offsetHeight;
      if (!W || !H) return;
      try {
        globe = createGlobe(canvas, {
          devicePixelRatio: dpr, width: W, height: H, phi: cam.phi, theta: cam.theta,
          dark: 0.7, diffuse: 1.6, mapSamples: 16000, mapBrightness: 13, mapBaseBrightness: 0.05,
          baseColor: [0.14, 0.4, 0.58], markerColor: LIME, glowColor: [0.55, 0.72, 0.62],
          arcColor: SKY, arcWidth: 0.5, arcHeight: 0.32, markerElevation: 0.01, scale: 1, markers: [], arcs: [],
        });
      } catch { /* no WebGL: the page still reads fine on its plain background */ }
    };
    build();

    let last = performance.now();
    const frame = (now: number) => {
      const vw = window.innerWidth, vh = window.innerHeight;
      const { key, act, since } = live.current;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const k = reduce ? 1 : 1 - Math.exp(-dt * 2.6);
      const t = target(key, act, vw, vh);

      // where the ball is, how big, how open
      cam.flat += (t.flat - cam.flat) * k;
      const flatScale = t.zoom;
      const globeScale = t.D / H;
      const tScale = t.flat ? flatScale : globeScale;
      cam.scale += (tScale - cam.scale) * k;
      cam.tx += ((t.flat ? 0 : t.cx - vw / 2) - cam.tx) * k;
      cam.ty += ((t.flat ? 0 : t.cy - vh / 2) - cam.ty) * k;
      const zoomedIn = t.flat && t.zoom > 1.5;
      // India is parked on the right half of the screen, clear of the text
      cam.ox += ((zoomedIn ? (-0.123 * t.zoom + 0.28) * W : t.flat ? 0.2 * W : 0) - cam.ox) * k;
      cam.oy += ((zoomedIn ? (0.087 * t.zoom - 0.076) * W : 0) - cam.oy) * k;
      cam.alpha += (t.alpha - cam.alpha) * k;
      cam.bgT += (t.bgT - cam.bgT) * k;
      cam.overlay += (t.overlay - cam.overlay) * k;
      cam.deep += ((act === 1 && t.flat ? 1 : 0) - cam.deep) * k;

      const f = focus(t.focus);
      if (t.spin && !reduce) { cam.phi += 0.0026; cam.theta += (0.25 - cam.theta) * k; }
      else { cam.phi += wrap(f[0] - cam.phi) * k; cam.theta += (f[1] - cam.theta) * k; }

      // page colours
      const ocean = mix(NAVY_RGB, DEEP_RGB, cam.deep);
      const bgc = mix(LIME_RGB, ocean, cam.bgT);
      const css = `rgb(${bgc.map(Math.round).join(",")})`;
      bg.style.background = css;
      shade.style.background = `linear-gradient(90deg, ${css} 0%, ${css} 22%, transparent 62%)`;
      shade.style.opacity = String(cam.overlay);
      wrap_.style.transform = `translate(calc(-50% + ${cam.tx}px), calc(-50% + ${cam.ty}px))`;
      wrap_.style.opacity = String(cam.alpha);

      // arcs and markers for the current moment
      const drawn = reduce ? 1 : ease(clamp01((now - since - 500) / 1800));
      const pulse = reduce ? 0 : 0.5 + 0.5 * Math.sin(now * 0.004);
      const arcs: { from: LatLng; to: LatLng; color?: [number, number, number]; progress: number | [number, number] }[] = [];
      const markers: { location: LatLng; size: number; color: [number, number, number] }[] = [];
      const idx = key.startsWith("s") ? Number(key.slice(1)) : 0;
      const step = key.startsWith("j") ? Number(key.slice(1)) : -99;

      if (key === "hero") {
        STORIES.forEach((s, i) => {
          const p = reduce ? 1 : ((now * 0.00028 + i * 0.33) % 1) * 1.4;
          arcs.push({ from: s.loc, to: DELHI, progress: reduce ? 1 : [clamp01(p - 0.4), clamp01(p)] });
        });
      } else if (key.startsWith("s")) {
        STORIES.forEach((s, i) => arcs.push({ from: s.loc, to: DELHI, progress: i === idx - 1 ? drawn : i < idx - 1 ? 1 : 0 }));
      } else if (key === "land" || key === "numbers") {
        STORIES.forEach((s) => arcs.push({ from: s.loc, to: DELHI, progress: 1 }));
      }

      if (step >= 0) {
        // the journey is told from all three home markets at once: Toronto, New York and London
        const homes = STORIES.map((c) => c.loc);
        homes.forEach((h) => {
          if (step === 1 || step === 2) arcs.push({ from: DELHI, to: h, progress: step === 1 ? drawn : 1 });
          if (step === 3) arcs.push({ from: h, to: DELHI, progress: drawn });
          if (step >= 4 && step <= 6) arcs.push({ from: h, to: DELHI, progress: 1 });
          if (step === 7) arcs.push({ from: h, to: DELHI, progress: 1 }, { from: DELHI, to: h, color: LIME, progress: drawn });
          if (step >= 8) arcs.push({ from: h, to: DELHI, progress: 1 }, { from: DELHI, to: h, color: LIME, progress: 1 });
          markers.push({ location: h, size: 0.05 + (step < 3 || step >= 8 ? pulse * 0.03 : 0), color: LIME });
        });
        markers.push({ location: DELHI, size: 0.05 + (step >= 3 && step <= 7 ? pulse * 0.04 : 0), color: SKY });
      } else {
        STORIES.forEach((s, i) => markers.push({ location: s.loc, size: i === idx - 1 ? 0.07 : 0.035, color: LIME }));
        markers.push({ location: DELHI, size: 0.07 + (key === "land" ? pulse * 0.03 : 0), color: SKY });
        HOSPITAL_CITIES.forEach((c) => markers.push({ location: c, size: key === "land" ? 0.045 + pulse * 0.02 : 0.025, color: SKY }));
      }

      const mixc = (a: number[], b: number[]) => mix(a, b, cam.flat) as [number, number, number];
      const oceanN = ocean.map((v) => v / 255) as [number, number, number];
      globe?.update({
        phi: cam.phi, theta: cam.theta * (1 - cam.flat), flatten: cam.flat, scale: cam.scale, offset: [cam.ox, cam.oy],
        dark: 0.7 - cam.flat * 0.15, mapBrightness: 13 + cam.flat * 30,
        baseColor: mixc([0.14, 0.4, 0.58], oceanN), glowColor: mixc([0.55, 0.72, 0.62], oceanN),
        arcs, markers,
      });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const ro = new ResizeObserver(() => { if (Math.abs(canvas.offsetWidth - W) > 2 || Math.abs(canvas.offsetHeight - H) > 2) build(); });
    ro.observe(canvas);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); globe?.destroy(); };
  }, []);

  return (
    <div ref={bgRef} aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden" style={{ background: "rgb(230,238,201)" }}>
      {/* a 2:1 canvas that always covers the screen, so the unrolled map fills it */}
      <div ref={wrapRef} className="absolute left-1/2 top-1/2" style={{ width: "max(100vw, 200vh)", aspectRatio: "2 / 1" }}>
        <canvas ref={canvasRef} className="h-full w-full" />
      </div>
      <div ref={shadeRef} className="absolute inset-0" style={{ opacity: 0 }} />
    </div>
  );
}
