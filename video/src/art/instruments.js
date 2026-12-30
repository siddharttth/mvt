// Clocks and calendars: anything about time is shown as time.
import { h } from "../lib/dom.js";
import { ease, seg, lerp, clamp } from "../lib/ease.js";
import { svgRoot } from "./people.js";

/** An analog clock racing through `hours`, with a ring that fills and day markers that light up. */
export function clock({ w = 900, hours = 72, dark = true, unit = "hours" } = {}) {
  const VW = 900, VH = 640, svg = svgRoot(VW, VH, w), cx = 450, cy = 290, R = 222;
  const face = dark ? "#fffdf6" : "#fffdf6", ink = "#123458";
  svg.append(h("circle", { cx, cy, r: R + 36, fill: "none", stroke: dark ? "rgba(230,238,201,.16)" : "rgba(18,52,88,.14)", "stroke-width": 26 }));
  const arc = h("circle", { cx, cy, r: R + 36, fill: "none", stroke: "#35858E", "stroke-width": 26, "stroke-linecap": "round", transform: `rotate(-90 ${cx} ${cy})` });
  const circ = 2 * Math.PI * (R + 36); arc.setAttribute("stroke-dasharray", `0 ${circ}`);
  svg.append(arc, h("circle", { cx, cy, r: R, fill: face }));
  for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2, long = i % 5 === 0, r1 = R - (long ? 34 : 18), r2 = R - 8; svg.append(h("line", { x1: cx + Math.sin(a) * r1, y1: cy - Math.cos(a) * r1, x2: cx + Math.sin(a) * r2, y2: cy - Math.cos(a) * r2, stroke: ink, "stroke-width": long ? 7 : 3, "stroke-linecap": "round" })); }
  const hourH = h("line", { x1: cx, y1: cy, x2: cx, y2: cy - R * 0.5, stroke: ink, "stroke-width": 16, "stroke-linecap": "round" });
  const minH = h("line", { x1: cx, y1: cy, x2: cx, y2: cy - R * 0.78, stroke: "#35858E", "stroke-width": 10, "stroke-linecap": "round" });
  svg.append(hourH, minH, h("circle", { cx, cy, r: 16, fill: ink }));
  const readout = h("text", { x: cx, y: cy + R + 150, "text-anchor": "middle", "font-family": "Instrument Serif", "font-size": 88, fill: dark ? "#E6EEC9" : "#123458" }, "0 " + unit);
  svg.append(readout);
  const marks = [24, 48, 72].filter((m) => m <= hours).map((m) => { const a = (m / hours) * Math.PI * 2, x = cx + Math.sin(a) * (R + 36), y = cy - Math.cos(a) * (R + 36); const d = h("circle", { cx: x, cy: y, r: 20, fill: "#fffdf6", stroke: "#35858E", "stroke-width": 8 }); svg.append(d); return { d, m }; });
  return { el: svg, update(t) {
    const k = ease.inOut(seg(t, 0.15, 1.9)), H = hours * k;
    minH.setAttribute("transform", `rotate(${(H % 1) * 360} ${cx} ${cy})`); hourH.setAttribute("transform", `rotate(${(H % 12) * 30} ${cx} ${cy})`);
    arc.setAttribute("stroke-dasharray", `${circ * k} ${circ}`);
    readout.textContent = `${Math.round(H)} ${unit}`;
    marks.forEach((m) => { m.d.setAttribute("fill", H >= m.m - 0.5 ? "#35858E" : "#fffdf6"); m.d.setAttribute("r", H >= m.m - 0.5 && H < m.m + 3 ? 28 : 20); });
  } };
}

/** A month of boxes ticking off, with the first free day marked by a plane. */
export function calendar({ w = 900, days = 10, total = 14, dark = true, label = "No flying", flyAfter = true } = {}) {
  const cols = 7, cell = 108, gap = 14, VW = 900, VH = 120 + Math.ceil(total / cols) * (cell + gap) + 10, svg = svgRoot(VW, VH, w);
  const x0 = (VW - (cols * cell + (cols - 1) * gap)) / 2, y0 = 120;
  svg.append(h("rect", { x: x0 - 30, y: 20, width: cols * cell + (cols - 1) * gap + 60, height: 80, rx: 30, fill: "#35858E" }), h("text", { x: VW / 2, y: 76, "text-anchor": "middle", "font-family": "Jakarta", "font-weight": 800, "font-size": 40, fill: "#fff", "letter-spacing": 4 }, label.toUpperCase()));
  const boxes = Array.from({ length: total }, (_, i) => {
    const r = Math.floor(i / cols), c = i % cols, x = x0 + c * (cell + gap), y = y0 + r * (cell + gap);
    const g = h("g", { transform: `translate(${x},${y})` });
    const rect = h("rect", { width: cell, height: cell, rx: 22, fill: "#fffdf6", stroke: dark ? "rgba(230,238,201,.3)" : "rgba(18,52,88,.25)", "stroke-width": 3 });
    const num = h("text", { x: cell / 2, y: cell / 2 + 16, "text-anchor": "middle", "font-family": "Instrument Serif", "font-size": 56, fill: "#123458" }, String(i + 1));
    const x1 = h("path", { d: `M24 24 L${cell - 24} ${cell - 24} M${cell - 24} 24 L24 ${cell - 24}`, stroke: "#35858E", "stroke-width": 9, "stroke-linecap": "round", opacity: 0 });
    g.append(rect, num, x1); svg.append(g); return { rect, num, x1, g, i };
  });
  const plane = h("path", { d: "M10.5 13.5 3 11l1-2 8 .5 5-5c1-1 3-1 3 .5s-1 2.5-2 3.5l-4 4 .5 8-2 1-2.5-7.5L7 17l.5 3-1.5 1-2-4-3-1.5 1-1.5 3 .5z", fill: "#fff", transform: "scale(3.6)" });
  const pg = h("g", {}, plane); svg.append(pg);
  return { el: svg, update(t) {
    const n = Math.round(days * ease.out(seg(t, 0.25, 1.6)));
    boxes.forEach((b) => { const done = b.i < n; b.rect.setAttribute("fill", done ? "#8fc9c6" : "#fffdf6"); b.x1.setAttribute("opacity", done ? 1 : 0);
      const free = flyAfter && b.i === days; b.rect.setAttribute("stroke", free && n >= days ? "#35858E" : dark ? "rgba(230,238,201,.3)" : "rgba(18,52,88,.25)"); b.rect.setAttribute("stroke-width", free && n >= days ? 8 : 3); });
    const target = boxes[days] ?? boxes[total - 1], pos = target.g.getAttribute("transform").match(/translate\(([-\d.]+),([-\d.]+)\)/);
    pg.setAttribute("transform", `translate(${+pos[1] + 24},${+pos[2] + 26}) scale(${n >= days ? 1 + Math.sin(t * 6) * 0.04 : 0})`);
    pg.firstChild.setAttribute("fill", "#35858E");
  } };
}
