import { h, put, logoTile, ease, seg, lerp, scaffold, serif, foot, rise, C } from "../kit.js";

/** A quiet globe: patients' cities connect to India, then the brand lands. */
export default function route(ctx, root, s) {
  const { title, origins, destination = "India", brand = true, foot: note, dur = 3.2, bg = "navy" } = s;
  const L = scaffold(ctx, root, { bg });
  const { P, S } = L;
  const head = h("div", { style: serif(S.h1 * 1.05) }, ...String(title).split("*").map((p, i) => (i % 2 ? h("em", { style: { color: P.em } }, p) : p)));
  L.a.append(head);
  const svgW = 1080, svgH = 700;
  const svg = h("svg", { viewBox: `0 0 ${svgW} ${svgH}`, width: ctx.land ? 900 : 1000, height: ctx.land ? 584 : 648, style: { alignSelf: "center" } });
  const ring = (rx, ry, o) => h("ellipse", { cx: 560, cy: 350, rx, ry, fill: "none", stroke: C.sky, "stroke-width": 2, opacity: o });
  svg.append(h("circle", { cx: 560, cy: 350, r: 310, fill: "#0e2a49", stroke: C.sky, "stroke-width": 3 }), ring(310, 115, .35), ring(310, 215, .3), ring(115, 310, .3), ring(215, 310, .3));
  const dest = { x: 810, y: 340 };
  const arcs = origins.map((name, i) => {
    const n = origins.length, y = n === 1 ? 300 : 130 + (i * 380) / (n - 1), x = 215 + 55 * Math.sin(i * 1.9 + 0.6);
    const cx = (x + dest.x) / 2, cy = Math.min(y, dest.y) - 140 - i * 18;
    const path = h("path", { d: `M${x} ${y} Q${cx} ${cy} ${dest.x} ${dest.y}`, fill: "none", stroke: C.mint, "stroke-width": 5, "stroke-linecap": "round", "stroke-dasharray": "2 14" });
    const dot = h("circle", { cx: x, cy: y, r: 13, fill: C.lime });
    const label = h("text", { x: x - 10, y: y - 26, fill: C.lime, "font-size": 31, "font-weight": 700, "font-family": "Jakarta" }, name);
    const mover = h("circle", { cx: x, cy: y, r: 17, fill: C.lime, stroke: C.teal, "stroke-width": 6 });
    svg.append(path, dot, label, mover);
    return { path, mover, len: path.getTotalLength(), i };
  });
  const pin = h("circle", { cx: dest.x, cy: dest.y, r: 22, fill: C.teal, stroke: C.lime, "stroke-width": 5 });
  svg.append(pin, h("text", { x: dest.x - 40, y: dest.y + 72, fill: C.lime, "font-size": 38, "font-weight": 800, "font-family": "Jakarta" }, destination));
  L.b.append(svg);
  const lock = brand ? h("div", { style: { display: "flex", alignItems: "center", gap: "24px", alignSelf: ctx.land ? "flex-start" : "center", marginTop: ctx.land ? "0" : "10px" } }, logoTile(140), h("div", { style: serif(140, { color: C.lime }) }, "Curavia")) : null;
  const tag = brand ? h("div", { style: serif(S.h2 * 0.8, { color: C.mint, fontStyle: "italic", alignSelf: ctx.land ? "flex-start" : "center" }) }, "Where care crosses borders") : null;
  if (lock) (ctx.land ? L.a : L.b).append(lock, tag);
  const note2 = note ? foot(note, P, S) : null; if (note2) (ctx.land ? L.a : L.b).append(note2);
  return {
    dur, bg: P.bg, cues: [{ t: 0.55, k: "riser" }, { t: 1.9, k: "impact" }],
    update(t) {
      rise(head, t, 0.02, { dy: 44, dur: 0.4 });
      put(svg, { o: ease.out(seg(t, 0.15, 0.4)), s: lerp(0.96, 1.06, ease.out(seg(t, 0.15, 1.0))) });
      arcs.forEach((a) => { const k = ease.inOut(seg(t, 0.5 + a.i * 0.12, 1.3)), p = a.path.getPointAtLength(a.len * k);
        a.mover.setAttribute("cx", p.x); a.mover.setAttribute("cy", p.y); a.mover.style.opacity = k > 0 && k < 1 ? 1 : 0; a.path.style.opacity = 0.35 + 0.65 * k; });
      pin.setAttribute("r", 22 + Math.sin(seg(t, 1.7, 0.5) * Math.PI) * 14);
      if (lock) { put(lock, { o: ease.out(seg(t, 1.9, 0.35)), s: lerp(0.85, 1, ease.back(seg(t, 1.9, 0.5))) }); rise(tag, t, 2.3, { dy: 26, dur: 0.4 }); }
      if (note2) note2.style.opacity = ease.out(seg(t, dur - 0.9, 0.4)) * 0.85;
    },
  };
}
