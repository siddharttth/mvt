import { h, box, put } from "../lib/dom.js";
import { ease, seg, lerp } from "../lib/ease.js";

// The price gap, from the site's own indicative ranges. Shared scale per group.
export default function build(root) {
  const head = h("div", { class: "serif on-navy", style: { fontSize: "118px", lineHeight: 1.02 } }, "The price gap, ", h("em", {}, "honestly."));
  box(head, 90, 270, 900);
  const groups = [
    { title: "Knee replacement", max: 50000, rows: [["United States", 30000, 50000, "#E6EEC9"], ["India", 5000, 10000, "#8fc9c6"]] },
    { title: "Heart bypass", max: 50000, rows: [["United Kingdom", 25000, 40000, "#E6EEC9"], ["India", 6000, 12000, "#8fc9c6"]] },
  ];
  const fmt = (n) => "$" + n.toLocaleString("en-US");
  const built = groups.map((g, gi) => {
    const top = 640 + gi * 450;
    const title = h("div", { class: "serif on-navy", style: { fontSize: "84px" } }, g.title);
    box(title, 90, top, 900);
    root.append(title);
    const rows = g.rows.map(([label, lo, hi, color], ri) => {
      const y = top + 120 + ri * 150;
      const lab = h("div", { style: { fontSize: "36px", fontWeight: 700, color: "#E6EEC9" } }, label);
      const val = h("div", { style: { fontSize: "36px", fontWeight: 800, color } }, `${fmt(lo)}–${fmt(hi)}`);
      const head = h("div", { style: { display: "flex", justifyContent: "space-between" } }, lab, val);
      box(head, 90, y, 900);
      const track = h("div", { style: { background: "rgba(230,238,201,.14)", borderRadius: "16px", height: "36px" } });
      box(track, 90, y + 58, 900);
      const bar = h("div", { style: { position: "absolute", top: "0", height: "36px", borderRadius: "16px", background: color } });
      track.style.position = "absolute"; track.append(bar);
      root.append(head, track);
      return { head, track, bar, lo, hi, max: g.max };
    });
    return { title, rows, gi };
  });
  const foot = h("div", { class: "foot on-navy" }, "Indicative ranges from public price guides, procedure only, before flights and hotel. Your hospital quotes give the real figures.");
  box(foot, 90, 1560, 900);
  root.append(head, foot);
  return {
    dur: 3.8, bg: "#123458",
    update(t) {
      put(head, { o: ease.out(seg(t, .05, .35)), y: (1 - ease.out(seg(t, .05, .35))) * 40 });
      built.forEach((g) => {
        const base = .5 + g.gi * 1.2;
        put(g.title, { o: ease.out(seg(t, base, .3)), y: (1 - ease.out(seg(t, base, .3))) * 30 });
        g.rows.forEach((r, ri) => {
          const at = base + .25 + ri * .35, k = ease.out(seg(t, at, .8));
          put(r.head, { o: ease.out(seg(t, at, .25)) }); put(r.track, { o: ease.out(seg(t, at, .25)) });
          r.bar.style.left = (r.lo / r.max) * 100 + "%";
          r.bar.style.width = ((r.hi - r.lo) / r.max) * 100 * k + "%";
        });
      });
      put(foot, { o: ease.out(seg(t, 2.8, .4)) * .8 });
    },
  };
}
