// Real maps: Natural Earth country shapes (public domain) through d3-geo.
import { geoMercator, geoOrthographic, geoPath, geoInterpolate } from "d3-geo";
import { feature } from "topojson-client";
import { h } from "../lib/dom.js";
import { ease, seg, lerp, clamp } from "../lib/ease.js";
import { svgRoot, lengthOf } from "./people.js";

const topo = await (await fetch("/node_modules/world-atlas/countries-110m.json")).json();
const COUNTRIES = feature(topo, topo.objects.countries).features;
export const ID = { india: "356", kenya: "404", ghana: "288", tanzania: "834", uganda: "800", southafrica: "710", nigeria: "566", ethiopia: "231", zambia: "894", usa: "840", canada: "124", uk: "826" };
export const CITY = { newyork: [-74, 40.7], toronto: [-79.4, 43.65], london: [-0.13, 51.5], nairobi: [36.82, -1.29], accra: [-0.19, 5.6], lagos: [3.38, 6.52], johannesburg: [28.05, -26.2], daressalaam: [39.27, -6.79], kampala: [32.58, 0.35], addis: [38.75, 9.03],
  delhi: [77.21, 28.61], gurugram: [77.03, 28.46], mumbai: [72.88, 19.07], chennai: [80.27, 13.08], bengaluru: [77.59, 12.97] };
const colors = (dark) => ({ land: dark ? "rgba(230,238,201,.2)" : "rgba(18,52,88,.16)", edge: dark ? "rgba(230,238,201,.35)" : "rgba(18,52,88,.3)", sea: dark ? "#0e2a49" : "#cfdcba" });

const pinEl = (name, color, dark, big, side = "r", dy = 0) => { const g = h("g"); g.append(h("circle", { r: big ? 12 : 9, fill: color, stroke: dark ? "#E6EEC9" : "#fffdf6", "stroke-width": 3 }), h("text", { x: side === "l" ? -18 : 18, y: 9 + dy, "text-anchor": side === "l" ? "end" : "start", "font-family": "Jakarta", "font-weight": 800, "font-size": 30, fill: dark ? "#E6EEC9" : "#123458", stroke: dark ? "#0e2a49" : "#e6eec9", "stroke-width": 6, "paint-order": "stroke" }, name)); return g; };

/** A flat map. `highlight`: { id: colour }. `pins`: [{ name, at, color }]. `arcs`: [[from, to]]. */
export function flatMap({ w = 900, center = [17, 2], scale = 440, highlight = {}, pins = [], arcs = [], dark = true, sea = false, order = true } = {}) {
  const VW = 900, VH = 640, svg = svgRoot(VW, VH, w), C = colors(dark);
  const proj = geoMercator().center(center).scale(scale).translate([VW / 2, VH / 2]), path = geoPath(proj);
  svg.style.overflow = "hidden"; svg.style.borderRadius = "44px"; svg.style.background = C.sea;
  if (sea) svg.append(h("rect", { x: 0, y: 0, width: VW, height: VH, rx: 40, fill: C.sea }));
  const lit = [];
  COUNTRIES.forEach((f) => { const d = path(f); if (!d) return; const col = highlight[f.id]; const el = h("path", { d, fill: col ? "transparent" : C.land, stroke: C.edge, "stroke-width": 1.3 }); svg.append(el); if (col) lit.push({ el, col }); });
  const arcEls = arcs.map(([a, b], i) => { const p = h("path", { d: path({ type: "LineString", coordinates: [a, b] }), fill: "none", stroke: "#8fc9c6", "stroke-width": 6, "stroke-linecap": "round" }); svg.append(p); return { p, i }; });
  const dots = pins.map((pn) => { const [x, y] = proj(pn.at); const g = pinEl(pn.name, pn.color ?? "#35858E", dark, pn.big, pn.side, pn.dy); g.setAttribute("transform", `translate(${x},${y})`); svg.append(g); return { g, x, y }; });
  return { el: svg, update(t) {
    lit.forEach((l, i) => { const k = ease.out(seg(t, 0.3 + i * 0.18, 0.5)); l.el.setAttribute("fill", l.col); l.el.setAttribute("fill-opacity", k); l.el.setAttribute("stroke-width", 1.3 + (t > 0.3 + i * 0.18 && t < 0.9 + i * 0.18 ? 2.5 : 0)); });
    arcEls.forEach((a) => { const L = lengthOf(a.p), k = ease.inOut(seg(t, 0.8 + a.i * 0.2, 1.3)); a.p.setAttribute("stroke-dasharray", `${L} ${L}`); a.p.setAttribute("stroke-dashoffset", L * (1 - k)); });
    dots.forEach((d, i) => { const k = ease.back(seg(t, 0.3 + i * 0.15, 0.45)); d.g.setAttribute("transform", `translate(${d.x},${d.y}) scale(${k})`); d.g.style.opacity = clamp(k * 2); });
  } };
}

/** A turning globe that settles on a place, with arcs flying in. */
export function globe({ w = 900, from = [-20, 10], to = [60, 18], arcs = [], pins = [], highlight = {}, dark = true } = {}) {
  const VW = 900, VH = 640, svg = svgRoot(VW, VH, w), C = colors(dark), R = 296, cx = 450, cy = 320;
  const proj = geoOrthographic().scale(R).translate([cx, cy]).clipAngle(90), path = geoPath(proj);
  svg.append(h("circle", { cx, cy, r: R + 14, fill: "none", stroke: dark ? "rgba(143,201,198,.35)" : "rgba(18,52,88,.25)", "stroke-width": 4 }), h("circle", { cx, cy, r: R, fill: C.sea }));
  const els = COUNTRIES.map((f) => { const el = h("path", { fill: highlight[f.id] ?? C.land, stroke: C.edge, "stroke-width": 1.2 }); svg.append(el); return { f, el }; });
  const arcEls = arcs.map(([a, b]) => { const p = h("path", { fill: "none", stroke: "#8fc9c6", "stroke-width": 6, "stroke-linecap": "round" }); svg.append(p); return { p, a, b }; });
  const dots = pins.map((pn) => { const g = pinEl(pn.name, pn.color ?? "#35858E", dark, pn.big, pn.side, pn.dy); svg.append(g); return { g, at: pn.at }; });
  return { el: svg, update(t) {
    const k = ease.inOut(seg(t, 0, 2.2));
    proj.rotate([-lerp(from[0], to[0], k), -lerp(from[1], to[1], k)]);
    els.forEach((e) => e.el.setAttribute("d", path(e.f) || ""));
    const dd = seg(t, 1.1, 1.2);
    arcEls.forEach((a) => { const ip = geoInterpolate(a.a, a.b), prog = ease.inOut(dd), n = 40, coords = Array.from({ length: n + 1 }, (_, i) => ip((i / n) * prog));
      a.p.setAttribute("d", dd > 0 ? path({ type: "LineString", coordinates: coords }) || "" : ""); });
    dots.forEach((d) => { const pt = proj(d.at), vis = geoPath(proj)({ type: "Point", coordinates: d.at }); d.g.setAttribute("transform", `translate(${pt[0]},${pt[1]})`); d.g.style.opacity = vis ? clamp((t - 1.0) * 3) : 0; });
  } };
}
