// Illustrated scenes: queue, people grid, people meeting, family, visa office.
import { h } from "../lib/dom.js";
import { ease, seg, lerp, clamp } from "../lib/ease.js";
import { person, svgRoot, SKIN, lengthOf } from "./people.js";

const COATS = ["#123458", "#35858E", "#4E8D9C", "#1f6a73", "#8fc9c6", "#E6EEC9"];

/** A line of people winding away to a door in the distance, crawling forward. */
export function queue({ w = 900, dark = true, count = 24 } = {}) {
  const VW = 900, VH = 640, svg = svgRoot(VW, VH, w);
  const road = h("path", { d: "M60 610 C320 610 260 400 470 400 S700 215 835 175", fill: "none", stroke: dark ? "rgba(230,238,201,.12)" : "rgba(18,52,88,.12)", "stroke-width": 120, "stroke-linecap": "round" });
  const track = h("path", { d: "M60 610 C320 610 260 400 470 400 S700 215 835 175", fill: "none" });
  const door = h("g", { transform: "translate(835,175)" }, h("rect", { x: -34, y: -92, width: 68, height: 92, rx: 8, fill: "#35858E" }), h("rect", { x: -22, y: -80, width: 44, height: 80, rx: 5, fill: dark ? "#0e2a49" : "#123458" }), h("circle", { cx: 0, cy: -118, r: 22, fill: "#fffdf6" }), h("line", { x1: 0, y1: -118, x2: 0, y2: -132, stroke: "#123458", "stroke-width": 4, "stroke-linecap": "round" }));
  const hand = h("line", { x1: 0, y1: -118, x2: 0, y2: -108, stroke: "#123458", "stroke-width": 4, "stroke-linecap": "round" }); door.append(hand);
  svg.append(road, track, door);
  const folks = Array.from({ length: count }, (_, i) => ({ i, p: person({ skin: i % 4, coat: COATS[(i * 5) % COATS.length], hair: undefined, bag: i % 5 === 2 }) }));
  folks.forEach((f) => svg.append(f.p.g));
  return { el: svg, update(t) {
    const len = lengthOf(track), flow = t * 0.045;
    const order = folks.map((f) => ({ f, s: ((f.i / count) + flow) % 1 })).sort((a, b) => b.s - a.s);
    order.forEach(({ f, s }, z) => {
      const pt = track.getPointAtLength(len * (0.02 + s * 0.96)), sc = lerp(1.05, 0.26, Math.pow(s, 0.75));
      f.p.pose({ x: pt.x, y: pt.y, s: sc, flip: 1, walk: t * 3 + f.i, bob: 0 });
      f.p.g.style.opacity = clamp(Math.min(s / 0.06, (1 - s) / 0.05));
      svg.append(f.p.g);
    });
    hand.setAttribute("transform", `rotate(${t * 360 * 0.4},0,-118)`);
  } };
}

/** 100 little people, the first N lit up. */
export function peopleGrid({ w = 900, total = 100, lit = 28, dark = true } = {}) {
  const cols = 10, VW = 900, VH = 640, svg = svgRoot(VW, VH, w), cells = [];
  const base = dark ? "rgba(230,238,201,.22)" : "rgba(18,52,88,.2)";
  for (let i = 0; i < total; i++) {
    const c = i % cols, r = Math.floor(i / cols), x = 70 + c * 82, y = 40 + r * 60;
    const g = h("g", { transform: `translate(${x},${y})` });
    const head = h("circle", { cx: 0, cy: 12, r: 11, fill: base }), body = h("path", { d: "M-17 50 v-14 a17 17 0 0 1 34 0 v14 z", fill: base });
    g.append(head, body); svg.append(g); cells.push({ head, body, g });
  }
  return { el: svg, update(t) {
    const n = Math.round(lit * ease.out(seg(t, 0.35, 1.5)));
    cells.forEach((c, i) => { const on = i < n; const col = on ? "#35858E" : base; c.head.setAttribute("fill", on ? "#8fc9c6" : base); c.body.setAttribute("fill", col);
      const pop = on && i === n - 1 ? 1.35 : 1; c.g.setAttribute("transform", c.g.getAttribute("transform").replace(/ scale\(.*\)/, "") + ` scale(${pop})`); });
  } };
}

/** Two people walking towards each other: the coordinator with a name board, or a handshake. */
export function meet({ w = 900, variant = "airport", name = "AMINA", dark = false } = {}) {
  const VW = 900, VH = 640, svg = svgRoot(VW, VH, w);
  const floor = h("rect", { x: 0, y: 560, width: VW, height: 80, rx: 0, fill: dark ? "rgba(230,238,201,.1)" : "rgba(18,52,88,.1)" });
  svg.append(floor);
  if (variant === "airport") {
    svg.append(h("rect", { x: 540, y: 30, width: 330, height: 56, rx: 14, fill: "#123458" }), h("text", { x: 705, y: 70, "text-anchor": "middle", "font-family": "Jakarta", "font-weight": 800, "font-size": 34, fill: "#E6EEC9", "letter-spacing": 6 }, "ARRIVALS"));
    svg.append(h("rect", { x: 540, y: 110, width: 160, height: 450, rx: 10, fill: dark ? "#0e2a49" : "#c8d6b2" }), h("rect", { x: 710, y: 110, width: 160, height: 450, rx: 10, fill: dark ? "#0e2a49" : "#c8d6b2" }));
  }
  const you = person({ skin: 2, coat: "#35858E", bag: true }), coord = person({ skin: 1, coat: "#123458", sign: variant === "airport" ? name : null });
  const plane = h("path", { d: "M10.5 13.5 3 11l1-2 8 .5 5-5c1-1 3-1 3 .5s-1 2.5-2 3.5l-4 4 .5 8-2 1-2.5-7.5L7 17l.5 3-1.5 1-2-4-3-1.5 1-1.5 3 .5z", fill: "#123458", transform: "translate(0,0) scale(4)" });
  const planeG = h("g", {}, plane); svg.append(planeG, you.g, coord.g);
  const dir = variant === "handshake" ? 1 : 0;
  return { el: svg, update(t) {
    const k = ease.inOut(seg(t, 0.1, 1.6)), arrive = seg(t, 1.7, 0.5);
    const yx = lerp(900, 560, k), cx = lerp(0, 330, k);
    coord.pose({ x: lerp(-90, 250, k), y: 575, s: 1.5, flip: 1, walk: k < 1 ? t * 9 : 0, reach: dir ? arrive : 0, wave: variant === "airport" ? arrive : 0 });
    you.pose({ x: lerp(1000, variant === "handshake" ? 440 : 470, k), y: 575, s: 1.5, flip: -1, walk: k < 1 ? t * 9 + 2 : 0, reach: dir ? arrive : 0 });
    planeG.setAttribute("transform", `translate(${lerp(-100, 1000, seg(t, 0, 2.6))},${150 + Math.sin(t * 2) * 6})`);
    planeG.style.opacity = variant === "airport" ? 0.9 : 0;
  } };
}

/** Three people, one with a suitcase, walking together. */
export function family({ w = 900, dark = false } = {}) {
  const VW = 900, VH = 640, svg = svgRoot(VW, VH, w);
  svg.append(h("rect", { x: 0, y: 560, width: VW, height: 80, fill: dark ? "rgba(230,238,201,.1)" : "rgba(18,52,88,.1)" }));
  const a = person({ skin: 1, coat: "#123458", bag: true }), b = person({ skin: 1, coat: "#35858E" }), c = person({ skin: 2, coat: "#4E8D9C", bag: true });
  const sun = h("circle", { cx: 740, cy: 150, r: 54, fill: dark ? "#8fc9c6" : "#35858E", opacity: 0.35 });
  svg.append(sun, a.g, b.g, c.g);
  return { el: svg, update(t) {
    const k = ease.out(seg(t, 0, 1.4)), sw = t * 5;
    a.pose({ x: lerp(-200, 250, k), y: 560, s: 1.8, walk: sw }); b.pose({ x: lerp(-380, 440, k), y: 560, s: 1.25, walk: sw + 1 }); c.pose({ x: lerp(-540, 640, k), y: 560, s: 1.8, walk: sw + 2 });
    sun.setAttribute("r", 54 + Math.sin(t * 2) * 3);
  } };
}

/** A visa office, a passport sliding in, an approval stamp slamming down. */
export function visa({ w = 900, dark = true } = {}) {
  const VW = 900, VH = 640, root = svgRoot(VW, VH, w), svg = h("g", { transform: "translate(120,-10) scale(0.74)" });
  root.append(svg);
  const wall = dark ? "#1b4a73" : "#dfe6d0", ink = dark ? "#E6EEC9" : "#123458";
  const pediment = h("polygon", { points: "130,200 450,70 770,200", fill: wall, stroke: ink, "stroke-width": 5 });
  const plaque = h("rect", { x: 370, y: 130, width: 160, height: 46, rx: 10, fill: "#35858E" }), plaqueT = h("text", { x: 450, y: 163, "text-anchor": "middle", "font-family": "Jakarta", "font-weight": 800, "font-size": 30, fill: "#fff", "letter-spacing": 6 }, "VISA");
  const base = h("rect", { x: 130, y: 200, width: 640, height: 30, fill: wall, stroke: ink, "stroke-width": 5 });
  svg.append(pediment, plaque, plaqueT, base);
  [190, 330, 520, 660].forEach((x) => svg.append(h("rect", { x, y: 230, width: 50, height: 280, fill: wall, stroke: ink, "stroke-width": 5 })));
  svg.append(h("rect", { x: 130, y: 510, width: 640, height: 28, fill: wall, stroke: ink, "stroke-width": 5 }), h("rect", { x: 100, y: 538, width: 700, height: 24, fill: wall, stroke: ink, "stroke-width": 5 }));
  svg.append(h("rect", { x: 400, y: 330, width: 100, height: 180, rx: 8, fill: "#123458" }));
  // the passport and the stamp
  const pass = h("g"), cover = h("rect", { x: -95, y: -125, width: 190, height: 250, rx: 16, fill: "#123458", stroke: "#8fc9c6", "stroke-width": 5 });
  const globe = h("g", { stroke: "#8fc9c6", "stroke-width": 4, fill: "none" }, h("circle", { cx: 0, cy: -20, r: 44 }), h("ellipse", { cx: 0, cy: -20, rx: 18, ry: 44 }), h("line", { x1: -44, y1: -20, x2: 44, y2: -20 }));
  pass.append(cover, globe, h("text", { x: 0, y: 78, "text-anchor": "middle", "font-family": "Jakarta", "font-weight": 800, "font-size": 26, fill: "#8fc9c6", "letter-spacing": 5 }, "PASSPORT"));
  const stamp = h("g"), ring = h("circle", { r: 78, fill: "none", stroke: "#35858E", "stroke-width": 9 }), ring2 = h("circle", { r: 64, fill: "none", stroke: "#35858E", "stroke-width": 3 }), tick = h("path", { d: "M-34 2 l24 26 l46 -54", fill: "none", stroke: "#35858E", "stroke-width": 13, "stroke-linecap": "round", "stroke-linejoin": "round" });
  stamp.append(ring, ring2, tick); stamp.style.mixBlendMode = "normal";
  const flash = h("circle", { r: 150, fill: "#fffdf6", opacity: 0 });
  root.append(pass, flash, stamp);
  return { el: root, update(t) {
    const k = ease.out(seg(t, 0.1, 0.8));
    pass.setAttribute("transform", `translate(330,${lerp(800, 470, k)}) rotate(${lerp(14, -6, k)}) scale(1.25)`);
    const st = seg(t, 1.3, 0.28), landed = t > 1.3 + 0.28;
    const sc = lerp(2.4, 1, ease.out(st));
    stamp.setAttribute("transform", `translate(520,450) rotate(-14) scale(${sc * 1.25})`); stamp.style.opacity = t > 1.3 ? clamp(st * 2) : 0;
    flash.setAttribute("transform", "translate(520,450)"); flash.setAttribute("opacity", landed ? Math.max(0, 0.55 - (t - 1.58) * 2.2) : 0);
    root.style.transform = landed && t < 1.75 ? `translate(${Math.sin(t * 90) * 6}px,0)` : "none";
  } };
}
