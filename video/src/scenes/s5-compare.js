import { h, box, put } from "../lib/dom.js";
import { ease, seg, lerp } from "../lib/ease.js";

// Feature 2: two or three hospitals reply in 48-72 hours, side by side.
export default function build(root) {
  const badge = h("div", { class: "serif", style: { width: "110px", height: "110px", borderRadius: "55px", background: "#35858E", color: "#fff", fontSize: "76px", display: "grid", placeItems: "center" } }, "2");
  box(badge, 90, 250);
  const head = h("div", { class: "serif on-navy", style: { fontSize: "108px", lineHeight: 1.02 } }, "2 to 3 hospitals reply in ", h("em", {}, "48 to 72 hours"), ".");
  box(head, 90, 390, 900);
  const quotes = [
    { n: "Hospital A", note: "Opinion + itemised quote", lo: 5800, hi: 6800 },
    { n: "Hospital B", note: "Opinion + itemised quote", lo: 4600, hi: 5400 },
    { n: "Hospital C", note: "Opinion + itemised quote", lo: 5000, hi: 6200 },
  ];
  const cards = quotes.map((q, i) => {
    const bar = h("div", { style: { position: "absolute", left: "0", top: "0", height: "100%", background: "#35858E", borderRadius: "14px", transformOrigin: "left" } });
    const track = h("div", { style: { position: "relative", height: "28px", background: "#dfe6d0", borderRadius: "14px", marginTop: "18px" } }, bar);
    const card = h("div", { class: "card", style: { padding: "34px 44px", color: "#123458" } },
      h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline" } },
        h("div", { style: { fontSize: "46px", fontWeight: 800 } }, q.n),
        h("div", { class: "serif", style: { fontSize: "66px", color: "#1f6a73" } }, `$${q.lo.toLocaleString("en-US")}–${q.hi.toLocaleString("en-US")}`)),
      h("div", { style: { fontSize: "30px", fontWeight: 500, opacity: .7, marginTop: "4px" } }, q.note), track);
    box(card, 90, 780 + i * 250, 900);
    root.append(card);
    return { card, bar, q };
  });
  const cap = h("div", { class: "serif on-navy" }, "Side by side. ", h("em", {}, "Nothing hidden."));
  cap.style.fontSize = "80px";
  box(cap, 90, 1560, 900);
  const foot = h("div", { class: "foot on-navy" }, "Example quotes for illustration. Your hospital quotes give the real figures.");
  box(foot, 90, 1690, 880);
  root.append(badge, head, cap, foot);
  return {
    dur: 4.0, bg: "#123458",
    update(t) {
      put(badge, { o: ease.out(seg(t, .02, .3)), s: lerp(.4, 1, ease.back(seg(t, .02, .45))) });
      put(head, { o: ease.out(seg(t, .08, .35)), y: (1 - ease.out(seg(t, .08, .35))) * 40 });
      cards.forEach((c, i) => {
        const k = ease.back(seg(t, .6 + i * .35, .55));
        put(c.card, { o: ease.out(seg(t, .6 + i * .35, .25)), x: (1 - k) * 700 });
        c.bar.style.left = (c.q.lo / 10000) * 100 + "%";
        c.bar.style.width = ((c.q.hi - c.q.lo) / 10000) * 100 * ease.out(seg(t, 1.0 + i * .35, .6)) + "%";
        c.bar.style.transform = "none";
      });
      put(cap, { o: ease.out(seg(t, 2.4, .4)), y: (1 - ease.out(seg(t, 2.4, .4))) * 36 });
      put(foot, { o: ease.out(seg(t, 3.0, .4)) * .8 });
    },
  };
}
