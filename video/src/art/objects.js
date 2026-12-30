// Objects that make an idea visible: hospitals, reports, shields, price tags, video calls, quotes, doctors, airlines, phones.
import { h, ICONS } from "../lib/dom.js";
import { ease, seg, lerp, clamp } from "../lib/ease.js";
import { svgRoot, person } from "./people.js";

const ic = (name, size, color, sw = 2) => h("path", { d: ICONS[name], fill: "none", stroke: color, "stroke-width": sw, "stroke-linecap": "round", "stroke-linejoin": "round", transform: `scale(${size / 24})` });
const NAVY = "#123458", TEAL = "#35858E", MINT = "#8fc9c6", LIME = "#E6EEC9", CARD = "#fffdf6";
const hospitalG = (x, y, s = 1, dark = true) => { const g = h("g", { transform: `translate(${x},${y}) scale(${s})` });
  g.append(h("rect", { x: -90, y: -200, width: 180, height: 200, rx: 14, fill: CARD, stroke: NAVY, "stroke-width": 6 }), h("rect", { x: -34, y: -250, width: 68, height: 56, rx: 12, fill: TEAL }), h("path", { d: "M-12 -222 h24 M0 -234 v24", stroke: "#fff", "stroke-width": 10, "stroke-linecap": "round" }), h("rect", { x: -26, y: -60, width: 52, height: 60, rx: 8, fill: NAVY }));
  [[-62, -170], [22, -170], [-62, -110], [22, -110]].forEach(([wx, wy]) => g.append(h("rect", { x: wx, y: wy, width: 40, height: 36, rx: 7, fill: MINT })));
  return g; };

/** Hospitals with question marks floating up (5 questions), or a network of buildings. */
export function hospital({ w = 900, variant = "questions", dark = true } = {}) {
  const VW = 900, VH = 640, svg = svgRoot(VW, VH, w);
  svg.append(h("rect", { x: 0, y: 560, width: VW, height: 80, fill: dark ? "rgba(230,238,201,.1)" : "rgba(18,52,88,.1)" }));
  const hs = variant === "network" ? [[170, 570, 1.0], [450, 570, 1.3], [730, 570, 1.0]].map(([x, y, s]) => { const g = hospitalG(x, y, s); svg.append(g); return { g, x, y, s }; }) : [(() => { const g = hospitalG(450, 580, 2.1); svg.append(g); return { g, x: 450, y: 580, s: 2.1 }; })()];
  const qs = Array.from({ length: variant === "questions" ? 5 : 0 }, (_, i) => { const t = h("text", { "font-family": "Instrument Serif", "font-size": 90, fill: dark ? "#8fc9c6" : TEAL, "text-anchor": "middle" }, "?"); svg.append(t); return { t, x: [130, 270, 640, 780, 450][i], base: [320, 200, 220, 340, 80][i], i }; });
  const pinsN = variant === "network" ? [[200, 250], [450, 150], [700, 250]] : [];
  const pins = pinsN.map(([x, y]) => { const g = h("g", { transform: `translate(${x},${y})` }, h("circle", { r: 24, fill: TEAL, stroke: CARD, "stroke-width": 6 })); svg.append(g); return { g, x, y }; });
  return { el: svg, update(t) {
    hs.forEach((o, i) => { const k = ease.back(seg(t, 0.05 + i * 0.15, 0.55)); o.g.setAttribute("transform", `translate(${o.x},${o.y}) scale(${o.s * k})`); });
    qs.forEach((q) => { const k = seg(t, 0.3 + q.i * 0.22, 1.4), y = q.base - k * 40; q.t.setAttribute("x", q.x); q.t.setAttribute("y", y); q.t.setAttribute("opacity", Math.sin(clamp(k) * Math.PI)); q.t.setAttribute("transform", `rotate(${Math.sin(t * 3 + q.i) * 10} ${q.x} ${y})`); });
    pins.forEach((p, i) => p.g.setAttribute("transform", `translate(${p.x},${p.y + Math.sin(t * 3 + i) * 7}) scale(${ease.back(seg(t, 0.5 + i * 0.15, 0.4))})`));
  } };
}

/** Your reports leave a phone and arrive at three hospitals. */
export function reports({ w = 900, dark = true } = {}) {
  const VW = 900, VH = 640, svg = svgRoot(VW, VH, w);
  const phone = h("g", { transform: "translate(120,320)" }, h("rect", { x: -80, y: -150, width: 160, height: 300, rx: 30, fill: CARD, stroke: NAVY, "stroke-width": 7 }), h("rect", { x: -56, y: -110, width: 112, height: 12, rx: 6, fill: MINT }), h("rect", { x: -56, y: -80, width: 80, height: 12, rx: 6, fill: MINT }), h("rect", { x: -56, y: -50, width: 96, height: 12, rx: 6, fill: MINT }), h("circle", { cx: 0, cy: 118, r: 11, fill: NAVY }));
  svg.append(phone);
  const targets = [[740, 120], [740, 320], [740, 520]];
  targets.forEach(([x, y]) => { const g = hospitalG(x, y + 70, 0.5); svg.append(g); });
  const paper = (i) => { const g = h("g"); g.append(h("rect", { x: -34, y: -44, width: 68, height: 88, rx: 8, fill: CARD, stroke: NAVY, "stroke-width": 5 }), h("line", { x1: -18, y1: -18, x2: 18, y2: -18, stroke: TEAL, "stroke-width": 6, "stroke-linecap": "round" }), h("line", { x1: -18, y1: 2, x2: 18, y2: 2, stroke: TEAL, "stroke-width": 6, "stroke-linecap": "round" }), h("line", { x1: -18, y1: 22, x2: 4, y2: 22, stroke: TEAL, "stroke-width": 6, "stroke-linecap": "round" })); svg.append(g); return g; };
  const papers = targets.flatMap((tg, i) => [0, 1].map((j) => ({ g: paper(), tg, i, j })));
  const lines = targets.map(([x, y]) => h("path", { d: `M220 320 Q430 ${y < 320 ? 120 : y > 320 ? 520 : 320} ${x - 90} ${y}`, fill: "none", stroke: dark ? "rgba(143,201,198,.5)" : "rgba(18,52,88,.3)", "stroke-width": 4, "stroke-dasharray": "3 14", "stroke-linecap": "round" }));
  lines.forEach((l) => svg.insertBefore(l, svg.firstChild));
  return { el: svg, update(t) {
    papers.forEach((p) => { const k = ease.inOut(seg(t, 0.3 + p.i * 0.25 + p.j * 0.35, 1.0)); const [tx, ty] = p.tg; const x = lerp(160, tx - 90, k), y = lerp(320, ty, k) + Math.sin(k * Math.PI) * (ty < 320 ? -90 : ty > 320 ? 90 : -40);
      p.g.setAttribute("transform", `translate(${x},${y}) scale(${lerp(1, 0.5, k)}) rotate(${(1 - k) * -12})`); p.g.setAttribute("opacity", k > 0 && k < 0.97 ? 1 : 0); });
  } };
}

/** A shield: five ticks for a checklist, or a warning with a magnifier. */
export function shield({ w = 900, variant = "checks", dark = true } = {}) {
  const VW = 900, VH = 640, svg = svgRoot(VW, VH, w), cx = 450, cy = 310;
  svg.append(h("path", { d: `M${cx} 30 L${cx + 230} 110 V300 C${cx + 230} 470 ${cx + 110} 560 ${cx} 610 C${cx - 110} 560 ${cx - 230} 470 ${cx - 230} 300 V110 Z`, fill: variant === "checks" ? CARD : TEAL, stroke: dark ? MINT : NAVY, "stroke-width": 10 }));
  const marks = [];
  if (variant === "checks") { [[-110, -40], [110, -40], [-120, 100], [120, 100], [0, 240]].forEach(([dx, dy], i) => { const g = h("g", { transform: `translate(${cx + dx},${cy + dy - 70})` }, h("circle", { r: 48, fill: TEAL }), h("path", { d: "M-22 2 l16 18 l30 -38", fill: "none", stroke: "#fff", "stroke-width": 12, "stroke-linecap": "round", "stroke-linejoin": "round" })); svg.append(g); marks.push({ g, dx, dy, i }); }); }
  else { const g = h("g", { transform: `translate(${cx},${cy})` }, h("polygon", { points: "0,-150 140,100 -140,100", fill: CARD, stroke: NAVY, "stroke-width": 10, "stroke-linejoin": "round" }), h("line", { x1: 0, y1: -70, x2: 0, y2: 30, stroke: NAVY, "stroke-width": 22, "stroke-linecap": "round" }), h("circle", { cx: 0, cy: 68, r: 13, fill: NAVY })); svg.append(g); marks.push({ g, dx: 0, dy: 0, i: 0, warn: true }); }
  const lens = variant === "warning" ? h("g", {}, h("circle", { r: 70, fill: "rgba(255,253,246,.25)", stroke: CARD, "stroke-width": 16 }), h("line", { x1: 50, y1: 50, x2: 110, y2: 110, stroke: CARD, "stroke-width": 18, "stroke-linecap": "round" })) : null; if (lens) svg.append(lens);
  return { el: svg, update(t) {
    marks.forEach((m) => { const k = ease.back(seg(t, 0.35 + m.i * 0.28, 0.45)); m.g.setAttribute("transform", `translate(${cx + m.dx},${(m.warn ? cy : cy + m.dy - 70)}) scale(${k * (m.warn ? 1 + Math.sin(t * 6) * 0.03 : 1)})`); });
    if (lens) lens.setAttribute("transform", `translate(${cx + 130 + Math.sin(t * 2) * 60},${cy + 150 + Math.cos(t * 2) * 30})`);
  } };
}

/** A swinging price tag. */
export function tag({ w = 900, text = "$0", dark = true } = {}) {
  const VW = 900, VH = 640, svg = svgRoot(VW, VH, w);
  svg.append(h("line", { x1: 450, y1: -40, x2: 450, y2: 90, stroke: dark ? MINT : NAVY, "stroke-width": 6 }));
  const g = h("g"); g.append(h("path", { d: "M0 0 L190 120 V430 a40 40 0 0 1 -40 40 H-150 a40 40 0 0 1 -40 -40 V120 Z", fill: CARD, stroke: NAVY, "stroke-width": 9, "stroke-linejoin": "round", transform: "translate(0,0)" }), h("circle", { cx: 0, cy: 120, r: 22, fill: TEAL, stroke: NAVY, "stroke-width": 7 }), h("text", { x: 0, y: 360, "text-anchor": "middle", "font-family": "Instrument Serif", "font-size": 250, fill: TEAL }, text), h("text", { x: 0, y: 430, "text-anchor": "middle", "font-family": "Jakarta", "font-weight": 800, "font-size": 34, fill: NAVY, "letter-spacing": 5 }, "TO SHARE"));
  svg.append(g);
  const coins = [0, 1, 2].map((i) => { const c = h("g", { transform: `translate(${90 + i * 80},${590})` }, h("ellipse", { rx: 56, ry: 18, fill: MINT, stroke: NAVY, "stroke-width": 5 })); svg.append(c); return c; });
  return { el: svg, update(t) { const k = ease.back(seg(t, 0, 0.6)); g.setAttribute("transform", `translate(450,${90 - (1 - k) * 600}) rotate(${Math.sin(t * 3.2) * 8 * Math.exp(-t * 0.5)} 0 -50)`); } };
}

/** Two screens, a surgeon in India and you at home. */
export function videocall({ w = 900, dark = true } = {}) {
  const VW = 900, VH = 640, svg = svgRoot(VW, VH, w);
  const screen = (x, label, bg, coat, skin) => { const g = h("g", { transform: `translate(${x},180)` }); g.append(h("rect", { x: -190, y: -20, width: 380, height: 290, rx: 26, fill: bg, stroke: NAVY, "stroke-width": 7 }), h("rect", { x: -210, y: 270, width: 420, height: 22, rx: 11, fill: NAVY }));
    const p = person({ skin, coat }); p.pose({ x: 0, y: 270, s: 1.05 }); const clip = h("clipPath", { id: "c" + x }, h("rect", { x: -184, y: -14, width: 368, height: 278, rx: 22 })); g.append(clip); const pg = h("g", { "clip-path": `url(#c${x})` }, p.g); g.append(pg);
    g.append(h("rect", { x: -190, y: 330, width: 380, height: 56, rx: 28, fill: dark ? "rgba(230,238,201,.12)" : CARD }), h("text", { x: 0, y: 368, "text-anchor": "middle", "font-family": "Jakarta", "font-weight": 800, "font-size": 30, fill: dark ? LIME : NAVY }, label)); svg.append(g); return g; };
  screen(230, "Your surgeon", "#d5e7e3", "#fffdf6", 1); screen(670, "You, at home", "#c9ddea", "#35858E", 2);
  const waves = [0, 1, 2].map((i) => { const c = h("path", { d: "M-30 -40 a60 60 0 0 1 0 80", fill: "none", stroke: dark ? MINT : TEAL, "stroke-width": 8, "stroke-linecap": "round" }); svg.append(c); return c; });
  const live = h("g", { transform: "translate(450,70)" }, h("rect", { x: -90, y: -26, width: 180, height: 52, rx: 26, fill: TEAL }), h("circle", { cx: -52, cy: 0, r: 9, fill: LIME }), h("text", { x: 10, y: 11, "text-anchor": "middle", "font-family": "Jakarta", "font-weight": 800, "font-size": 28, fill: "#fff" }, "LIVE")); svg.append(live);
  return { el: svg, update(t) { waves.forEach((wv, i) => { const k = (t * 0.9 + i / 3) % 1; wv.setAttribute("transform", `translate(${380 + k * 140},340) scale(${0.6 + k * 0.7})`); wv.setAttribute("opacity", Math.sin(k * Math.PI)); }); live.setAttribute("opacity", 0.6 + 0.4 * (Math.sin(t * 6) * 0.5 + 0.5)); } };
}

/** A quote with line items; the excluded one is highlighted under a magnifier. */
export function invoice({ w = 900, dark = true } = {}) {
  const VW = 900, VH = 640, svg = svgRoot(VW, VH, w);
  svg.append(h("rect", { x: 160, y: 20, width: 580, height: 600, rx: 34, fill: CARD, stroke: NAVY, "stroke-width": 8 }), h("text", { x: 210, y: 100, "font-family": "Instrument Serif", "font-size": 66, fill: NAVY }, "Quote"), h("line", { x1: 210, y1: 130, x2: 690, y2: 130, stroke: MINT, "stroke-width": 6 }));
  const items = ["Surgeon and theatre", "Implant", "Room nights", "Medicines", "Excluded: complications"].map((txt, i) => { const g = h("g", { transform: `translate(210,${190 + i * 84})` }); const last = i === 4; g.append(h("rect", { x: -10, y: -34, width: 500, height: 62, rx: 14, fill: last ? "#d5e7e3" : "transparent" }), h("circle", { cx: 16, cy: -4, r: 14, fill: last ? NAVY : TEAL }), h("text", { x: 50, y: 6, "font-family": "Jakarta", "font-weight": 700, "font-size": 33, fill: NAVY }, txt), h("rect", { x: 400, y: -10, width: 80, height: 12, rx: 6, fill: last ? "transparent" : MINT })); svg.append(g); return g; });
  const lens = h("g", {}, h("circle", { r: 78, fill: "rgba(53,133,142,.18)", stroke: TEAL, "stroke-width": 16 }), h("line", { x1: 56, y1: 56, x2: 120, y2: 120, stroke: TEAL, "stroke-width": 20, "stroke-linecap": "round" })); svg.append(lens);
  return { el: svg, update(t) { items.forEach((g, i) => { const k = ease.out(seg(t, 0.2 + i * 0.18, 0.35)); g.setAttribute("opacity", k); }); const k = ease.inOut(seg(t, 1.2, 1.0)); lens.setAttribute("transform", `translate(${lerp(640, 745, k)},${lerp(120, 575, k)}) scale(${1 + Math.sin(t * 5) * 0.03})`); } };
}

/** Three doctor cards: initials, name, speciality chips. (No real faces.) */
export function profiles({ w = 900, dark = true } = {}) {
  const VW = 900, VH = 640, svg = svgRoot(VW, VH, w);
  const docs = [["Dr. A. Rao", "Cardiology"], ["Dr. S. Mehta", "Orthopedics"], ["Dr. K. Nair", "Oncology"]].map(([n, s], i) => { const g = h("g", { transform: `translate(${60 + i * 270},60)` });
    g.append(h("rect", { width: 240, height: 520, rx: 34, fill: CARD, stroke: NAVY, "stroke-width": 7 }), h("circle", { cx: 120, cy: 110, r: 62, fill: "#d5e7e3" }), h("text", { x: 120, y: 132, "text-anchor": "middle", "font-family": "Instrument Serif", "font-size": 66, fill: NAVY }, n.split(" ").slice(1).map((x) => x[0]).join("")), h("text", { x: 120, y: 226, "text-anchor": "middle", "font-family": "Jakarta", "font-weight": 800, "font-size": 30, fill: NAVY }, n), h("rect", { x: 30, y: 256, width: 180, height: 44, rx: 22, fill: TEAL }), h("text", { x: 120, y: 287, "text-anchor": "middle", "font-family": "Jakarta", "font-weight": 700, "font-size": 24, fill: "#fff" }, s));
    [340, 380, 420].forEach((y, j) => g.append(h("rect", { x: 30, y, width: j === 2 ? 110 : 180, height: 16, rx: 8, fill: MINT }))); svg.append(g); return { g, i }; });
  return { el: svg, update(t) { docs.forEach((d) => { const k = ease.back(seg(t, 0.1 + d.i * 0.2, 0.55)); d.g.setAttribute("transform", `translate(${60 + d.i * 270},${60 + (1 - k) * 260 + Math.sin(t * 2 + d.i) * 5})`); d.g.setAttribute("opacity", ease.out(seg(t, 0.1 + d.i * 0.2, 0.3))); }); } };
}

/** The two airlines, with their logos, over a faint route. */
export function airlines({ w = 900, dark = true } = {}) {
  const VW = 900, VH = 640, svg = svgRoot(VW, VH, w);
  const card = (y, src, label, sub) => { const g = h("g", { transform: `translate(0,${y})` }); g.append(h("rect", { x: 40, y: 0, width: 820, height: 250, rx: 40, fill: CARD }), h("image", { href: src, x: 90, y: 40, width: 360, height: 170, preserveAspectRatio: "xMidYMid meet" }), h("text", { x: 490, y: 110, "font-family": "Jakarta", "font-weight": 800, "font-size": 40, fill: NAVY }, label), h("text", { x: 490, y: 160, "font-family": "Jakarta", "font-weight": 600, "font-size": 30, fill: "#4a6075" }, sub)); svg.append(g); return g; };
  const a = card(40, "/assets/logos/ethiopian.svg", "Ethiopian Airlines", "Flies to India"), b = card(340, "/assets/logos/indigo.svg", "IndiGo", "Nairobi to Mumbai");
  svg.append(h("text", { x: 450, y: 628, "text-anchor": "middle", "font-family": "Jakarta", "font-weight": 600, "font-size": 24, fill: dark ? "rgba(230,238,201,.8)" : "rgba(18,52,88,.8)" }, "Logos belong to their owners and name the airlines only. No affiliation."));
  return { el: svg, update(t) { [a, b].forEach((g, i) => { const k = ease.back(seg(t, 0.15 + i * 0.35, 0.6)); g.setAttribute("transform", `translate(${(1 - k) * 900},${[40, 340][i]})`); }); } };
}

/** A phone with a conversation starting. */
export function phone({ w = 900, dark = true } = {}) {
  const VW = 900, VH = 640, svg = svgRoot(VW, VH, w);
  svg.append(h("rect", { x: 250, y: 10, width: 400, height: 620, rx: 56, fill: CARD, stroke: NAVY, "stroke-width": 9 }), h("rect", { x: 380, y: 28, width: 140, height: 18, rx: 9, fill: NAVY }));
  const bub = [[290, 110, 250, "#d5e7e3", false], [360, 250, 250, TEAL, true], [290, 390, 300, "#d5e7e3", false], [380, 520, 230, TEAL, true]].map(([x, y, bw, col, you], i) => { const g = h("g", { transform: `translate(${x},${y})` }); g.append(h("rect", { width: bw, height: 100, rx: 40, fill: col }), h("rect", { x: 28, y: 30, width: bw - 100, height: 14, rx: 7, fill: you ? "#fff" : NAVY, opacity: 0.8 }), h("rect", { x: 28, y: 58, width: bw - 150, height: 14, rx: 7, fill: you ? "#fff" : NAVY, opacity: 0.5 })); svg.append(g); return { g, x, y, i }; });
  return { el: svg, update(t) { bub.forEach((b) => { const k = ease.back(seg(t, 0.2 + b.i * 0.45, 0.45)); b.g.setAttribute("transform", `translate(${b.x},${b.y + (1 - k) * 40}) scale(${k})`); b.g.setAttribute("opacity", k > 0 ? 1 : 0); }); } };
}

/** Five icons in a row: the whole trip in one glance. */
export function journey({ w = 900, dark = true } = {}) {
  const VW = 900, VH = 640, svg = svgRoot(VW, VH, w);
  const names = ["chat", "hospital", "plane", "bed", "home"], lab = ["Share", "Compare", "Fly", "Heal", "Home"];
  svg.append(h("line", { x1: 100, y1: 320, x2: 800, y2: 320, stroke: dark ? "rgba(230,238,201,.25)" : "rgba(18,52,88,.2)", "stroke-width": 8, "stroke-linecap": "round" }));
  const fill = h("line", { x1: 100, y1: 320, x2: 100, y2: 320, stroke: TEAL, "stroke-width": 10, "stroke-linecap": "round" }); svg.append(fill);
  const nodes = names.map((n, i) => { const g = h("g", { transform: `translate(${100 + i * 175},320)` }); g.append(h("circle", { r: 68, fill: CARD, stroke: TEAL, "stroke-width": 8 }), h("g", { transform: "translate(-30,-30)" }, ic(n, 60, NAVY, 1.9)), h("text", { y: 130, "text-anchor": "middle", "font-family": "Jakarta", "font-weight": 800, "font-size": 34, fill: dark ? LIME : NAVY }, lab[i])); svg.append(g); return { g, i, x: 100 + i * 175 }; });
  return { el: svg, update(t) { fill.setAttribute("x2", 100 + 700 * ease.inOut(seg(t, 0.2, 1.6))); nodes.forEach((n) => { const at = 0.2 + (n.i / 4) * 1.6, k = ease.back(seg(t, at, 0.4)); n.g.setAttribute("transform", `translate(${n.x},320) scale(${k})`); n.g.firstChild.setAttribute("fill", t > at + 0.1 ? TEAL : CARD); }); } };
}
