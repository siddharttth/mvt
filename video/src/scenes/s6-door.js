import { h, box, put, icon } from "../lib/dom.js";
import { ease, seg, lerp } from "../lib/ease.js";

// Feature 3: one coordinator, airport to flight home.
export default function build(root) {
  const badge = h("div", { class: "serif", style: { width: "110px", height: "110px", borderRadius: "55px", background: "#35858E", color: "#fff", fontSize: "76px", display: "grid", placeItems: "center" } }, "3");
  box(badge, 90, 250);
  const head = h("div", { class: "serif", style: { fontSize: "112px", lineHeight: 1.02 } }, "One coordinator. ", h("em", {}, "Door to door."));
  box(head, 90, 390, 900);
  const steps = [["plane", "We meet you at the airport"], ["bed", "A hotel minutes from the hospital"], ["shield", "Someone is always with you"], ["hospital", "Heal, with a plan"], ["home", "Fly home with your records"]];
  const x0 = 150, y0 = 800, gap = 150;
  const line = h("div", { style: { background: "#35858E", width: "10px", borderRadius: "5px", transformOrigin: "top" } });
  box(line, x0 + 45, y0 + 50, 10, gap * (steps.length - 1));
  const base = h("div", { style: { background: "#c8d6b2", width: "10px", borderRadius: "5px" } });
  box(base, x0 + 45, y0 + 50, 10, gap * (steps.length - 1));
  root.append(badge, head, base, line);
  const nodes = steps.map(([ic, label], i) => {
    const circle = h("div", { style: { width: "100px", height: "100px", borderRadius: "50px", display: "grid", placeItems: "center", border: "6px solid #35858E", background: "#fffdf6", color: "#35858E" } }, icon(ic, 52, "currentColor", 2));
    const txt = h("div", { style: { fontSize: "50px", fontWeight: 700, lineHeight: 1.12, width: "700px" } }, label);
    box(circle, x0, y0 + i * gap); box(txt, x0 + 150, y0 + i * gap + 8);
    root.append(circle, txt);
    return { circle, txt };
  });
  return {
    dur: 4.0, bg: "#E6EEC9",
    update(t) {
      put(badge, { o: ease.out(seg(t, .02, .3)), s: lerp(.4, 1, ease.back(seg(t, .02, .45))) });
      put(head, { o: ease.out(seg(t, .08, .35)), y: (1 - ease.out(seg(t, .08, .35))) * 40 });
      const total = 0.7 * (steps.length - 1);
      line.style.height = gap * (steps.length - 1) * ease.inOut(seg(t, .7, total + .2)) + "px";
      nodes.forEach((n, i) => {
        const at = .6 + i * .7, k = ease.back(seg(t, at, .45)), on = t >= at + .1;
        put(n.circle, { s: lerp(1, 1.0, k) + (on ? Math.sin(seg(t, at, .35) * Math.PI) * .18 : 0) });
        n.circle.style.background = on ? "#35858E" : "#fffdf6";
        n.circle.style.color = on ? "#fff" : "#35858E";
        put(n.txt, { o: lerp(.3, 1, ease.out(seg(t, at, .3))), x: (1 - ease.out(seg(t, at, .4))) * 40 });
      });
    },
  };
}
