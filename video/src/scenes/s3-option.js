import { h, box, put, icon, logoTile } from "../lib/dom.js";
import { ease, seg, lerp } from "../lib/ease.js";

// There's a third option. Three cities fly to India; the brand lands.
export default function build(root) {
  const title = h("div", { class: "serif on-navy", style: { fontSize: "140px", lineHeight: 1.0 } }, "There's a ", h("em", {}, "third"), " option.");
  box(title, 90, 290, 900);

  const svg = h("svg", { viewBox: "0 0 1080 700", width: 1080, height: 700 });
  box(svg, 0, 600); svg.style.transformOrigin = "540px 350px";
  // a quiet globe: outline and a few meridians
  const ring = (rx, ry, o) => h("ellipse", { cx: 560, cy: 340, rx, ry, fill: "none", stroke: "#4E8D9C", "stroke-width": 2, opacity: o });
  svg.append(h("circle", { cx: 560, cy: 340, r: 300, fill: "#0e2a49", stroke: "#4E8D9C", "stroke-width": 3, opacity: .9 }), ring(300, 110, .35), ring(300, 210, .3), ring(110, 300, .3), ring(210, 300, .3));
  const from = [{ n: "New York", x: 230, y: 330 }, { n: "Toronto", x: 300, y: 200 }, { n: "London", x: 500, y: 110 }];
  const delhi = { x: 800, y: 330 };
  const arcs = from.map((c, i) => {
    const cx = (c.x + delhi.x) / 2, cy = Math.min(c.y, delhi.y) - 150 - i * 25;
    const d = `M${c.x} ${c.y} Q${cx} ${cy} ${delhi.x} ${delhi.y}`;
    const path = h("path", { d, fill: "none", stroke: "#8fc9c6", "stroke-width": 5, "stroke-linecap": "round", "stroke-dasharray": "2 14", opacity: .9 });
    const dot = h("circle", { cx: c.x, cy: c.y, r: 13, fill: "#E6EEC9" });
    const label = h("text", { x: c.x - 20, y: c.y - 28, fill: "#E6EEC9", "font-size": 30, "font-weight": 700, "font-family": "Jakarta" }, c.n);
    const plane = h("circle", { cx: 0, cy: 0, r: 17, fill: "#E6EEC9", stroke: "#35858E", "stroke-width": 6 });
    svg.append(path, dot, label, plane);
    return { path, plane, len: path.getTotalLength(), i };
  });
  const dest = h("circle", { cx: delhi.x, cy: delhi.y, r: 22, fill: "#35858E", stroke: "#E6EEC9", "stroke-width": 5 });
  const destL = h("text", { x: delhi.x - 40, y: delhi.y + 70, fill: "#E6EEC9", "font-size": 36, "font-weight": 800, "font-family": "Jakarta" }, "India");
  svg.append(dest, destL);

  const logo = logoTile(150);
  const word = h("div", { class: "serif on-navy", style: { fontSize: "150px", lineHeight: 1 } }, "Curavia");
  const brand = h("div", { style: { display: "flex", alignItems: "center", gap: "26px", justifyContent: "center" } }, logo, word);
  box(brand, 0, 1360, 1080);
  const tag = h("div", { class: "serif", style: { fontSize: "66px", color: "#8fc9c6", textAlign: "center", fontStyle: "italic" } }, "Where care crosses borders");
  box(tag, 0, 1550, 1080);
  root.append(title, svg, brand, tag);
  return {
    dur: 3.2, bg: "#123458",
    update(t) {
      put(title, { o: ease.out(seg(t, .02, .4)), y: (1 - ease.out(seg(t, .02, .4))) * 44 });
      put(svg, { o: ease.out(seg(t, .15, .4)), s: lerp(1.05, 1.28, ease.out(seg(t, .15, .9))) });
      arcs.forEach((a) => {
        const k = ease.inOut(seg(t, .5 + a.i * .12, 1.3));
        const p = a.path.getPointAtLength(a.len * k), q = a.path.getPointAtLength(Math.min(a.len, a.len * k + 2));
        const ang = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI + 45;
        a.plane.setAttribute("cx", p.x); a.plane.setAttribute("cy", p.y);
        a.path.setAttribute("stroke-dasharray", "2 14"); a.path.style.opacity = .35 + .65 * k;
        a.plane.style.opacity = k > 0 && k < 1 ? 1 : (k >= 1 ? 0 : 0);
      });
      dest.setAttribute("r", 22 + Math.sin(seg(t, 1.7, .5) * Math.PI) * 14);
      put(brand, { o: ease.out(seg(t, 1.9, .35)), s: lerp(.85, 1, ease.back(seg(t, 1.9, .5))) });
      put(tag, { o: ease.out(seg(t, 2.3, .4)), y: (1 - ease.out(seg(t, 2.3, .4))) * 30 });
    },
  };
}
