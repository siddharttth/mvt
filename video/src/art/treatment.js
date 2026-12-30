// The ten treatment drawings from the website, as animated hero art. Original artwork.
import { h, ICONS } from "../lib/dom.js";
import { ease, seg, lerp } from "../lib/ease.js";
import { svgRoot, lengthOf } from "./people.js";

const BONE = { fill: "#fffdf6" }, SOFT = { fill: "#4e8d9c", "fill-opacity": 0.5 };
const P = (d, extra = {}) => h("path", { d, ...extra });
const DRAW = {
  knee: () => [P("M62 18h28l-1 40c8 3 17 8 17 18 0 7-7 9-13 7-4 6-12 6-17 2-5 4-14 4-18-2-6 2-12-1-12-8 0-9 8-14 16-17z", BONE), P("M47 77c8-8 20-6 29-3 9-4 22-5 30 2 0 7-7 9-13 7-4 6-12 6-17 2-5 4-14 4-18-2-6 2-11 0-11-6z", SOFT), P("M50 93h54c0 9-7 13-14 16l-3 33H67l-3-33c-8-3-14-7-14-16z", BONE), P("M50 93h54", { "stroke-width": 7 })],
  hip: () => [P("M28 30c20-14 46-10 58 8 8 12 6 26-2 32l-14-6c-8 6-4 20-14 26-12 6-18-8-30-14-14-8-12-34 2-46z", BONE), h("circle", { cx: 86, cy: 72, r: 23, ...SOFT }), h("circle", { cx: 86, cy: 72, r: 14, ...BONE }), P("M94 82l16 8c10 0 16 8 12 16l-10 36H94l6-34c-4-6-8-12-14-15z", BONE)],
  spine: () => [[66, 16], [74, 42], [76, 68], [68, 94], [60, 120]].flatMap(([x, y], i) => [h("rect", { x: x - 14, y, width: 36, height: 20, rx: 8, ...(i === 2 ? SOFT : BONE) }), P(`M${x + 24} ${y + 10}h12`)]),
  heart: () => [P("M80 138C42 116 22 90 26 64c3-20 26-30 42-16l12 12 12-12c16-14 39-4 42 16 4 26-16 52-54 74z", BONE), P("M70 62c2 20 14 30 12 52", { "stroke-width": 6 }), h("circle", { cx: 80, cy: 88, r: 7, fill: "#123458" }), P("M70 56c34 4 46 34 16 60", { "stroke-dasharray": "7 7" })],
  ribbon: () => [P("M80 20c-20 0-28 14-22 30l40 90 20-10-32-70c-6-14-8-20-6-24z", BONE), P("M80 20c20 0 28 14 22 30l-40 90-20-10 32-70c6-14 8-20 6-24z", SOFT)],
  ivf: () => [h("circle", { cx: 80, cy: 80, r: 60, ...SOFT }), h("circle", { cx: 80, cy: 80, r: 46, ...BONE }), ...[[68, 68], [94, 72], [72, 94], [94, 96]].map(([x, y]) => h("circle", { cx: x, cy: y, r: 14, ...SOFT }))],
  weight: () => [P("M66 18v26c-22 8-34 30-32 54 2 26 22 40 46 38 28-2 46-22 44-52-1-18-10-30-22-30-10 0-12 10-20 8-4-2-4-8-4-18V18z", BONE), P("M104 62c-12 22-18 46-12 70", { "stroke-dasharray": "7 7" }), P("M104 56c12 2 19 13 20 28 1 24-10 40-32 48-6-24 0-52 12-76z", SOFT)],
  eye: () => [P("M14 80c18-30 42-44 66-44s48 14 66 44c-18 30-42 44-66 44S32 110 14 80z", BONE), h("circle", { cx: 80, cy: 80, r: 30, ...SOFT }), h("circle", { cx: 80, cy: 80, r: 13, fill: "#123458" }), h("circle", { cx: 86, cy: 73, r: 5, fill: "#fffdf6", stroke: "none" })],
};

/** A treatment drawing on a soft disc with orbit rings; the heart gets a heartbeat line, the spine a warning sign. */
export function treatment({ kind = "knee", w = 900, dark = true, extra = null } = {}) {
  const VW = 900, VH = 640, svg = svgRoot(VW, VH, w), ink = "#123458", cx = 450, cy = 310;
  const ring = h("circle", { cx, cy, r: 290, fill: "none", stroke: dark ? "#8fc9c6" : "#35858E", "stroke-width": 3, "stroke-dasharray": "4 16", "stroke-linecap": "round", opacity: 0.7 });
  const disc = h("circle", { cx, cy, r: 255, fill: dark ? "#E6EEC9" : "#fffdf6", opacity: 0.96 });
  const art = h("g", { transform: `translate(${cx - 230},${cy - 230}) scale(2.88)`, fill: "none", stroke: ink, "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" });
  DRAW[kind]().forEach((n) => art.append(n));
  svg.append(ring, disc, art);
  const bits = [[110, 130], [800, 170], [770, 520], [140, 500]].map(([x, y], i) => { const g = h("g", { transform: `translate(${x},${y})`, stroke: dark ? "#8fc9c6" : "#35858E", "stroke-width": 9, "stroke-linecap": "round" }, h("line", { x1: -16, y1: 0, x2: 16, y2: 0 }), h("line", { x1: 0, y1: -16, x2: 0, y2: 16 })); svg.append(g); return { g, x, y, i }; });
  let ecg = null, ecgLen = 0;
  if (extra === "ecg") { ecg = h("polyline", { points: "40,560 220,560 270,560 300,500 340,610 380,430 420,590 450,560 560,560 600,520 640,600 670,560 860,560", fill: "none", stroke: "#35858E", "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round" }); svg.append(ecg); }
  let warn = null;
  if (extra === "warning") { warn = h("g", { transform: "translate(740,190)" }, h("polygon", { points: "0,-70 66,50 -66,50", fill: "#35858E", stroke: "#fffdf6", "stroke-width": 8, "stroke-linejoin": "round" }), h("line", { x1: 0, y1: -28, x2: 0, y2: 12, stroke: "#fff", "stroke-width": 11, "stroke-linecap": "round" }), h("circle", { cx: 0, cy: 32, r: 7, fill: "#fff" })); svg.append(warn); }
  return { el: svg, update(t) {
    disc.setAttribute("r", 255 * Math.min(1, ease.out(seg(t, 0, 0.45))) + Math.sin(t * 2.2) * 4);
    art.setAttribute("opacity", ease.out(seg(t, 0.1, 0.3)));
    ring.setAttribute("transform", `rotate(${t * 12} ${cx} ${cy})`);
    bits.forEach((b) => b.g.setAttribute("transform", `translate(${b.x},${b.y + Math.sin(t * 2 + b.i) * 8}) scale(${ease.back(seg(t, 0.4 + b.i * 0.1, 0.4))}) rotate(${t * 30})`));
    if (ecg) { const L = lengthOf(ecg); ecg.setAttribute("stroke-dasharray", `${L} ${L}`); ecg.setAttribute("stroke-dashoffset", L * (1 - ((t * 0.6) % 1))); }
    if (warn) { const s = 1 + Math.sin(t * 7) * 0.08 * (t > 0.6 ? 1 : 0); warn.setAttribute("transform", `translate(740,190) scale(${ease.back(seg(t, 0.5, 0.4)) * s})`); }
  } };
}
