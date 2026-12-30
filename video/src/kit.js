// Shared building blocks for every template: palette, layout scaffold, text helpers, animation helpers.
import { h, put, icon, logoTile } from "./lib/dom.js";
import { ease, seg, lerp, clamp } from "./lib/ease.js";
export { h, put, icon, logoTile, ease, seg, lerp, clamp };

export const C = { navy: "#123458", lime: "#E6EEC9", teal: "#35858E", sky: "#4E8D9C", card: "#fffdf6", mint: "#8fc9c6", tint: "#d5e7e3", deep: "#1f6a73" };

/** Colours for a scene background ("navy" or "lime"). */
export function pal(bg) {
  const dark = bg === "navy";
  return { dark, bg: dark ? C.navy : C.lime, fg: dark ? C.lime : C.navy, em: dark ? C.mint : C.teal, muted: dark ? "rgba(230,238,201,.8)" : "rgba(18,52,88,.8)", track: dark ? "rgba(230,238,201,.16)" : "#c8d6b2", accent: dark ? C.mint : C.teal };
}

/** Text with *emphasis* turned into italic accent words. */
export function rich(str, P) {
  return String(str).split("*").map((part, i) => (i % 2 ? h("em", { style: { color: P.em } }, part) : part));
}

/**
 * Frame for a scene. Portrait: text on top, visual below. Landscape: text left, visual right.
 * Returns the two regions to fill.
 */
export function scaffold(ctx, root, { bg = "lime", split = true, align = "center" } = {}) {
  const P = pal(bg);
  const land = ctx.land;
  const frame = h("div", { style: { position: "absolute", inset: "0", display: "flex", flexDirection: land && split ? "row" : "column", alignItems: land && split ? "center" : "stretch", justifyContent: land ? "center" : "safe center", gap: land ? "110px" : "54px", padding: land ? "120px 130px 100px" : "350px 130px 440px 90px", fontFamily: "Jakarta, sans-serif", color: P.fg } });
  const a = h("div", { style: { flex: land && split ? "1 1 0" : "none", display: "flex", flexDirection: "column", gap: land ? "26px" : "28px", minWidth: 0 } });
  const b = h("div", { style: { flex: land && split ? "1.05 1 0" : "none", display: "flex", flexDirection: "column", gap: "26px", minWidth: 0, alignItems: align === "center" && land ? "stretch" : "stretch" } });
  frame.append(a, b); root.append(frame);
  return { P, frame, a, b, S: sizes(ctx) };
}

export const sizes = (ctx) => ctx.land
  ? { h1: 104, h2: 78, body: 40, small: 30, foot: 24, num: 440, big: 150 }
  : { h1: 122, h2: 86, body: 46, small: 34, foot: 27, num: 540, big: 180 };

export const serif = (size, extra = {}) => ({ fontFamily: "Instrument Serif, Georgia, serif", fontWeight: 400, letterSpacing: "-0.015em", fontSize: size + "px", lineHeight: 1.02, ...extra });
export const foot = (text, P, S) => h("div", { style: { fontSize: S.foot + "px", lineHeight: 1.35, fontWeight: 500, color: P.muted, opacity: 0, maxWidth: "900px" } }, text);

/** Fade and rise an element into place. */
export const rise = (el, t, at, { dy = 40, dur = 0.4, o = 1 } = {}) => {
  const k = ease.out(seg(t, at, dur));
  put(el, { o: k * o, y: (1 - k) * dy });
};
/** Pop with overshoot. */
export const pop = (el, t, at, { dur = 0.5, from = 0.82, dy = 30 } = {}) => {
  const k = ease.back(seg(t, at, dur)), f = ease.out(seg(t, at, dur * 0.5));
  put(el, { o: f, y: (1 - k) * dy, s: lerp(from, 1, k) });
};
export const fmt = (n, d = 0) => Number(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
export const pill = (text, bg, color, size = 34) => h("div", { style: { display: "inline-flex", alignItems: "center", gap: "12px", borderRadius: "999px", fontWeight: 800, letterSpacing: ".16em", textTransform: "uppercase", fontSize: size + "px", padding: "16px 36px", background: bg, color, alignSelf: "flex-start" } }, text);
export const badge = (n) => h("div", { style: { ...serif(76), width: "110px", height: "110px", borderRadius: "55px", background: C.teal, color: "#fff", display: "grid", placeItems: "center", flex: "none" } }, String(n));

import { makeArt } from "./art/index.js";
/** Mounts an illustration at the top of a scene when the episode asks for one. Returns { el, update } or null. */
export function mountArt(spec, P, width) {
  if (!spec) return null;
  const a = makeArt(spec, { dark: P.dark, width });
  const box = h("div", { style: { width: width + "px", alignSelf: "center", flex: "none" } }, a.el);
  return { el: box, update: (t) => a.update(t + 0.3) };
}
