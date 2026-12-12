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

// Render quality steps down by itself if the machine cannot keep up (see the frame monitor below).
const LEVELS = [
  { dpr: 1.25, samples: 14000 },
  { dpr: 1, samples: 10000 },
  { dpr: 0.75, samples: 7000 },
  { dpr: 0.6, samples: 5000 },
];

// Phones: the ball sits in the middle of the globe window, between the header's real bottom edge and the window's bottom edge.
const HEADER_H = 68; // fallback for the pinned phone header (12 + 44 + 12); the real bottom is measured from the page
let headerBottom = HEADER_H;

// The phone's globe window takes this share of the screen height (keep in sync with h-[38svh] below).
const WIN = 0.38;

// hand-tuned so Delhi lands in the middle of the phone window during the India close-up
const M_X = 0.132, M_Y = 0.05;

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
  win: number; // phones only: 1 = the globe window is on screen, 0 = slid away
  hdr: number; // phones only: 1 = pinned header shown (while the globe is small), 0 = hidden
  nud: number; // phones only: 1 = the small ball may ease up once scrolling starts, 0 = it must not
};
const KEYS = ["lat", "lng", "spinW", "flat", "D", "cx", "cy", "zoom", "india", "alpha", "bgT", "deep", "overlay", "g", "ret", "fly", "pulse", "land", "win", "hdr", "nud"] as const;

// vh here is the height of the globe's stage: the whole screen on a laptop, the top window on a phone.
function keyframe(key: string, act: number, vw: number, vh: number): S {
  const m = vw < 768;
  const side = m ? { D: Math.max(100, Math.min(0.8 * vw, vh - headerBottom - 28)), cx: 0.5 * vw, cy: (headerBottom + vh) / 2 } : { D: 0.74 * vh, cx: 0.73 * vw, cy: 0.5 * vh };
  const big = { D: (m ? 1.7 : 1.9) * vh, cx: 0.5 * vw, cy: 0.5 * vh };
  const base: S = { lat: 20, lng: 79, spinW: 0, flat: 0, ...side, zoom: 1.45, india: 0, alpha: 1, bgT: 0, deep: 0, overlay: 0, g: 0, ret: 0, fly: 0, pulse: 0, land: 0, win: 1, hdr: 1, nud: 1 };
  if (key === "hero") return { ...base, lat: 20, lng: 60, spinW: 1, pulse: 1 };
  if (key.startsWith("s")) {
    const i = Number(key.slice(1));
    return { ...base, lat: STORIES[i - 1].loc[0], lng: STORIES[i - 1].loc[1], g: i };
  }
  if (key === "land") return { ...base, g: 3, land: 1 };
  if (key === "numbers") return { ...base, ...big, alpha: 0.16, g: 3, hdr: 0, nud: 0 };
  if (key === "end") return { ...base, ...big, alpha: 0, g: 3, win: 0, hdr: 0, nud: 0 };
  // the live-trip board looks like the last journey step; on a phone the globe window slides away for it
  const step = key === "board" ? 8 : Number(key.slice(1));
  const journey = { ...base, ...big, lat: 38, lng: 36, bgT: 1, g: 3, hdr: 0, nud: 0, deep: act === 1 ? 1 : 0 };
  if (step < 0) return { ...journey, overlay: 0.7 };
  const inIndia = act === 1 && step >= 3 && step <= 6;
  return {
    ...journey, flat: 1, overlay: 1,
    india: inIndia ? 1 : 0,
    fly: step === 3 ? 1 : 0,
    ret: step >= 8 ? 3 : step === 7 ? 1.5 : 0, // the way home is drawn city by city
    win: key === "board" ? 0 : 1,
  };
}

export default function WorldStage() {
  const winRef = useRef<HTMLDivElement>(null);
  const navyRef = useRef<HTMLDivElement>(null);
  const deepRef = useRef<HTMLDivElement>(null);
  const navyPageRef = useRef<HTMLDivElement>(null);
  const deepPageRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const fadeLimeRef = useRef<HTMLDivElement>(null);
  const fadeNavyRef = useRef<HTMLDivElement>(null);
  const fadeDeepRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const shadeNavyRef = useRef<HTMLDivElement>(null);
  const shadeDeepRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const probe = document.createElement("div");
    probe.style.cssText = "position:fixed;top:0;left:0;width:0;height:100svh;visibility:hidden;pointer-events:none";
    document.body.appendChild(probe);
    let svh = probe.offsetHeight || window.innerHeight;
    const readSvh = () => { svh = probe.offsetHeight || window.innerHeight; };
    window.addEventListener("resize", readSvh);
    let themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!themeMeta) { themeMeta = document.createElement("meta"); themeMeta.name = "theme-color"; document.head.appendChild(themeMeta); }
    const wrap_ = wrapRef.current, navy = navyRef.current, deep = deepRef.current;
    const shadeN = shadeNavyRef.current, shadeD = shadeDeepRef.current;
    const win = winRef.current, navyP = navyPageRef.current, deepP = deepPageRef.current;
    const fade = fadeRef.current, fadeL = fadeLimeRef.current, fadeN = fadeNavyRef.current, fadeD = fadeDeepRef.current;
    if (!wrap_ || !navy || !deep || !shadeN || !shadeD || !win || !navyP || !deepP || !fade || !fadeL || !fadeN || !fadeD) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const deviceDpr = window.devicePixelRatio || 1;
    let level = 0;
    let globe: ReturnType<typeof createGlobe> | null = null;
    let raf = 0, W = 0, H = 0;

    // Section positions are measured once (and when the layout changes), never inside the animation frame,
    // so scrolling does not force the browser to recalculate layout 60 times a second.
    type Anchor = { y: number; cam: string; act: number };
    let anchors: Anchor[] = [];
    const measure = () => {
      const hdr = document.querySelector(".lp-header");
      if (hdr instanceof HTMLElement && window.innerWidth < 768) headerBottom = Math.max(40, hdr.offsetHeight); // fixed at top:0, so its height is its bottom edge
      anchors = Array.from(document.querySelectorAll<HTMLElement>("[data-cam]"))
        .map((el) => {
          const r = el.getBoundingClientRect();
          const half = window.innerWidth < 768 ? Math.min(r.height / 2, svh * (1 - WIN) / 2) : r.height / 2;
          return { y: r.top + window.scrollY + half, cam: el.dataset.cam!, act: Number(el.dataset.act ?? 0) };
        })
        .sort((p, q) => p.y - q.y);
    };
    measure();
    const retry = window.setTimeout(measure, 700);
    const lateRetry = window.setTimeout(measure, 2500); // after web fonts and images settle
    const layoutObserver = new ResizeObserver(() => measure());
    layoutObserver.observe(document.body);
    window.addEventListener("resize", measure);

    // current (smoothed) state
    const cam: S & { phi: number; theta: number; spin: number } = {
      ...keyframe("hero", 0, window.innerWidth, window.innerHeight), phi: 0, theta: 0.25, spin: toAngles(20, 60)[0],
    };
    cam.phi = cam.spin;

    const build = () => {
      globe?.destroy();
      globe = null;
      const canvas = document.createElement("canvas");
      canvas.className = "h-full w-full";
      wrap_.replaceChildren(canvas);
      W = wrap_.offsetWidth; H = wrap_.offsetHeight;
      if (!W || !H) return;
      try {
        globe = createGlobe(canvas, {
          devicePixelRatio: Math.min(deviceDpr, LEVELS[level].dpr), width: W, height: H, phi: cam.phi, theta: cam.theta,
          dark: 0.7, diffuse: 1.6, mapSamples: LEVELS[level].samples, mapBrightness: 13, mapBaseBrightness: 0.05,
          baseColor: [0.14, 0.4, 0.58], markerColor: LIME, glowColor: [0.55, 0.72, 0.62],
          arcColor: ROUTE, arcWidth: 0.5, arcHeight: 0.32, markerElevation: 0.01, scale: 1, markers: [], arcs: [],
        });
      } catch { /* no WebGL: the page still reads on its plain background */ }
    };
    build();

    let last = performance.now();
    let slowFor = 0, cooldown = 0, lastY = window.scrollY, lastScrollAt = 0;
    const put = { hs: -1, hbg: "", fL: -1, fN: -1, fD: -1, ftf: "", navy: -1, deep: -1, navyP: -1, deepP: -1, sN: -1, sD: -1, wrap: -1, tf: "", wtf: "", wh: -1 };
    const setOpacity = (el: HTMLElement, key: "fL" | "fN" | "fD" | "navy" | "deep" | "navyP" | "deepP" | "sN" | "sD" | "wrap", v: number) => {
      const r = Math.round(clamp01(v) * 500) / 500;
      if (put[key] !== r) { put[key] = r; el.style.opacity = String(r); }
    };
    const frame = (now: number) => {
      const vw = window.innerWidth;
      const mobile = vw < 768;
      const vhFull = mobile ? svh : window.innerHeight;
      const vh = mobile ? vhFull * WIN : vhFull; // the globe's stage
      const rawDt = (now - last) / 1000;
      const dt = Math.min(0.1, rawDt);
      last = now;

      // frame monitor: if we are scrolling and frames stay slow, drop to a lighter render (once at a time)
      const sy = window.scrollY;
      if (sy !== lastY) { lastScrollAt = now; lastY = sy; }
      if (now - lastScrollAt < 400 && !document.hidden) {
        slowFor = rawDt > 0.028 ? slowFor + rawDt : Math.max(0, slowFor - rawDt * 2);
        if (slowFor > 1.0 && now > cooldown && level < LEVELS.length - 1) {
          level += 1; slowFor = 0; cooldown = now + 3000; build();
        }
      }

      // ---- 1. which two keyframes are we between, and how far? (pure function of scroll)
      const fy = sy + (mobile ? vhFull * (1 + WIN) / 2 : vh * 0.5); // on a phone the text lives in the lower part of the screen
      let ia = -1;
      for (let i = 0; i < anchors.length; i++) { if (anchors[i].y <= fy) ia = i; else break; }
      const A = anchors[Math.max(0, ia)], B = anchors[Math.min(anchors.length - 1, ia + 1)];
      let target: S;
      if (!A || !B) target = keyframe("hero", 0, vw, vh);
      else {
        const sa = keyframe(A.cam, A.act, vw, vh);
        const sb = keyframe(B.cam, B.act, vw, vh);
        const raw = ia >= 0 && B !== A ? clamp01((fy - A.y) / Math.max(1, B.y - A.y)) : 0;
        const t = smoother(clamp01((raw - 0.14) / 0.72)); // dwell near each section, glide in between
        target = { ...sa };
        for (const k of KEYS) target[k] = sa[k] + (sb[k] - sa[k]) * t;
        target.lng = sa.lng + wrapDeg(sb.lng - sa.lng) * t;
      }

      // Phones: the ball rests in the middle of its window at the top of the page, then eases up a little as soon as
      // scrolling starts, because text is now sliding in right under the window and the ball should still feel centred.
      if (mobile) target.cy -= Math.min(28, Math.max(12, vh * 0.075)) * target.nud * clamp01(sy / 90);

      // ---- 2. smooth it a touch so trackpad jitter never reaches the screen
      const k = reduce ? 1 : 1 - Math.exp(-dt * 9);
      for (const key of KEYS) if (key !== "lng") cam[key] += (target[key] - cam[key]) * k;
      cam.lng += wrapDeg(target.lng - cam.lng) * k; // longitude takes the short way round
      if (!reduce) cam.spin += 0.0026;
      const f = toAngles(cam.lat, cam.lng);
      cam.phi = f[0] + wrap(cam.spin - f[0]) * cam.spinW;
      cam.theta = f[1] + (0.25 - f[1]) * cam.spinW;

      // ---- 3. draw
      // Page colours are cross-fades between fixed layers (opacity only), so the browser never repaints them.
      const ocean = mix(NAVY_RGB, DEEP_RGB, cam.deep);
      setOpacity(navy, "navy", cam.bgT * (1 - cam.deep));
      setOpacity(deep, "deep", cam.bgT * cam.deep);
      if (mobile) {
        // the pinned header takes the page colour as its background, and whichever of navy/lime reads better as text
        const bgc = mix(LIME_RGB, ocean, cam.bgT).map(Math.round);
        const bgs = `rgb(${bgc.join(",")})`;
        if (bgs !== put.hbg) {
          put.hbg = bgs;
          document.documentElement.style.backgroundColor = bgs; // behind the iPhone status bar and on overscroll
          themeMeta.setAttribute("content", bgs);
          const lum = (0.2126 * bgc[0] + 0.7152 * bgc[1] + 0.0722 * bgc[2]) / 255;
          const root = document.documentElement.style;
          root.setProperty("--lp-hdr-bg", bgs);
          root.setProperty("--lp-hdr", lum > 0.42 ? "rgb(18,52,88)" : "rgb(230,238,201)");
        }
        // the header stays while the globe is small, and slides away as it grows into the map
        const show = Math.round(clamp01(cam.hdr) * 100) / 100;
        if (show !== put.hs) {
          put.hs = show;
          document.documentElement.style.setProperty("--lp-hdr-show", String(show));
          document.documentElement.dataset.lpHdr = show < 0.05 ? "off" : "on";
        }
      }
      setOpacity(navyP, "navyP", cam.bgT * (1 - cam.deep)); // the same colours behind the text on phones
      setOpacity(deepP, "deepP", cam.bgT * cam.deep);
      // phones: the window is the top 46% of the screen and slides off when the live-trip board arrives
      if (mobile) {
        const h = Math.round(vh);
        if (put.wh !== h) { put.wh = h; win.style.height = `${h}px`; fade.style.top = `${h}px`; }
        setOpacity(fadeL, "fL", 1 - cam.bgT);
        setOpacity(fadeN, "fN", cam.bgT * (1 - cam.deep));
        setOpacity(fadeD, "fD", cam.bgT * cam.deep);
        const slide = Math.round(-(1 - clamp01(cam.win)) * (h + 40) * 10) / 10; // window + its fade, in pixels
        const wtf = `translate3d(0, ${slide}px, 0)`;
        if (wtf !== put.wtf) { put.wtf = wtf; win.style.transform = wtf; fade.style.transform = wtf; }
      } else if (put.wh !== -2) { put.wh = -2; win.style.height = ""; win.style.transform = ""; fade.style.transform = ""; put.wtf = ""; }
      setOpacity(shadeN, "sN", cam.overlay * (1 - cam.deep));
      setOpacity(shadeD, "sD", cam.overlay * cam.deep);
      setOpacity(wrap_, "wrap", cam.alpha);
      if (cam.alpha < 0.012) { raf = requestAnimationFrame(frame); return; } // nothing visible: do no GL work

      const flat = clamp01(cam.flat);
      const globeScale = cam.D / H;
      const scale = globeScale + (cam.zoom * (1 + cam.india * 1.3) - globeScale) * flat;
      const tx = (cam.cx - vw / 2) * (1 - flat), ty = (cam.cy - vh / 2) * (1 - flat);
      const zoomNow = cam.zoom * (1 + cam.india * 1.3);
      // India is parked clear of the text: right of centre on desktop, upper middle on a phone
      const mob = mobile;
      const inX = -0.123 * zoomNow * W + (((mob ? 0.5 : 0.66) - 0.4) * vw) / 0.735 + (mob ? M_X * W : 0);
      const inY = 0.087 * zoomNow * W + (((mob ? 0.5 : 0.5) - 0.61) * vh) / 0.72 + (mob ? M_Y * W : 0);
      const ox = flat * ((0.2 * (1 - cam.india)) * W + inX * cam.india);
      const oy = flat * cam.india * inY;
      const tf = `translate3d(calc(-50% + ${Math.round(tx * 10) / 10}px), calc(-50% + ${Math.round(ty * 10) / 10}px), 0)`;
      if (tf !== put.tf) { put.tf = tf; wrap_.style.transform = tf; }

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

    const ro = new ResizeObserver(() => { if (Math.abs(wrap_.offsetWidth - W) > 2 || Math.abs(wrap_.offsetHeight - H) > 2) build(); });
    ro.observe(wrap_);
    return () => {
      cancelAnimationFrame(raf); window.clearTimeout(retry); window.clearTimeout(lateRetry);
      window.removeEventListener("resize", measure); window.removeEventListener("resize", readSvh); probe.remove(); layoutObserver.disconnect(); ro.disconnect(); globe?.destroy();
    };
  }, []);

  const layer = "absolute inset-0 will-change-[opacity]";
  return (
    <>
      {/* phones only: the page colour behind the text (the globe window sits on top of it) */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 md:hidden" style={{ background: "rgb(230,238,201)" }}>
        <div ref={navyPageRef} className={layer} style={{ background: "rgb(18,52,88)", opacity: 0 }} />
        <div ref={deepPageRef} className={layer} style={{ background: "rgb(9,36,64)", opacity: 0 }} />
      </div>

      {/* the globe: the whole screen behind everything on a laptop, a window across the top on a phone */}
      <div
        ref={winRef}
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-20 h-[38svh] overflow-hidden md:inset-0 md:z-0 md:h-auto"
        style={{ background: "rgb(230,238,201)", contain: "strict" }}
      >
        <div ref={navyRef} className={layer} style={{ background: "rgb(18,52,88)", opacity: 0 }} />
        <div ref={deepRef} className={layer} style={{ background: "rgb(9,36,64)", opacity: 0 }} />
        {/* a 2:1 canvas that always covers the stage, so the unrolled map fills it */}
        <div ref={wrapRef} className="lp-wrap absolute left-1/2 top-1/2 will-change-transform" style={{ aspectRatio: "2 / 1" }} />
        <div ref={shadeNavyRef} className={`${layer} lp-shade max-md:hidden`} style={{ ["--c" as string]: "rgb(18,52,88)", opacity: 0 }} />
        <div ref={shadeDeepRef} className={`${layer} lp-shade max-md:hidden`} style={{ ["--c" as string]: "rgb(9,36,64)", opacity: 0 }} />
      </div>
      {/* phones: text melts into the globe window instead of being cut off by it */}
      <div ref={fadeRef} aria-hidden className="pointer-events-none fixed inset-x-0 top-[38svh] z-20 h-8 md:hidden">
        <div ref={fadeLimeRef} className={layer} style={{ background: "linear-gradient(rgb(230,238,201), rgba(230,238,201,0))" }} />
        <div ref={fadeNavyRef} className={layer} style={{ background: "linear-gradient(rgb(18,52,88), rgba(18,52,88,0))", opacity: 0 }} />
        <div ref={fadeDeepRef} className={layer} style={{ background: "linear-gradient(rgb(9,36,64), rgba(9,36,64,0))", opacity: 0 }} />
      </div>
    </>
  );
}
