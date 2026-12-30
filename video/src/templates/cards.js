import { h, put, ease, seg, lerp, scaffold, serif, foot, rise, badge, fmt, C } from "../kit.js";

/** Cards that slide in one after another, each with a headline figure and a range bar. */
export default function cards(ctx, root, s) {
  const { title, n, cards: list, cap, foot: note, dur = 4, bg = "navy", prefix = "$", scale = 10000 } = s;
  const L = scaffold(ctx, root, { bg });
  const { P, S } = L;
  const badgeEl = n ? badge(n) : null;
  const head = h("div", { style: serif(S.h1) }, ...String(title).split("*").map((p, i) => (i % 2 ? h("em", { style: { color: P.em } }, p) : p)));
  L.a.append(...(badgeEl ? [badgeEl] : []), head);
  const capEl = cap ? h("div", { style: serif(S.h2 * 0.95) }, ...String(cap).split("*").map((p, i) => (i % 2 ? h("em", { style: { color: P.em } }, p) : p))) : null;
  const cs = list.map((c) => {
    const bar = h("div", { style: { position: "absolute", top: "0", height: "100%", background: C.teal, borderRadius: "14px" } });
    const track = h("div", { style: { position: "relative", height: "26px", background: "#dfe6d0", borderRadius: "14px", marginTop: "16px" } }, bar);
    const val = c.lo != null ? `${prefix}${fmt(c.lo)}–${fmt(c.hi)}` : c.value;
    const el = h("div", { style: { background: C.card, borderRadius: "40px", padding: "30px 40px", color: C.navy, width: ctx.land ? "860px" : "100%" } },
      h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "20px" } }, h("div", { style: { fontSize: "44px", fontWeight: 800 } }, c.name), h("div", { style: serif(64, { color: C.deep, whiteSpace: "nowrap" }) }, val)),
      h("div", { style: { fontSize: "29px", fontWeight: 500, opacity: 0.7, marginTop: "4px" } }, c.note || ""), ...(c.lo != null ? [track] : []));
    return { el, bar, c };
  });
  const col = h("div", { style: { display: "flex", flexDirection: "column", gap: "24px" } }, ...cs.map((c) => c.el));
  L.b.append(col);
  if (capEl) L.b.append(capEl);
  const note2 = note ? foot(note, P, S) : null; if (note2) (ctx.land ? L.a : L.b).append(note2);
  return {
    dur, bg: P.bg, cues: cs.map((_, i) => ({ t: 0.6 + i * 0.35, k: "pop" })),
    update(t) {
      if (badgeEl) put(badgeEl, { o: ease.out(seg(t, 0.02, 0.3)), s: lerp(0.4, 1, ease.back(seg(t, 0.02, 0.45))) });
      rise(head, t, 0.08, { dy: 36, dur: 0.35 });
      cs.forEach((c, i) => { const k = ease.back(seg(t, 0.6 + i * 0.35, 0.55)); put(c.el, { o: ease.out(seg(t, 0.6 + i * 0.35, 0.25)), x: (1 - k) * 700 });
        if (c.c.lo != null) { c.bar.style.left = (c.c.lo / scale) * 100 + "%"; c.bar.style.width = ((c.c.hi - c.c.lo) / scale) * 100 * ease.out(seg(t, 1.0 + i * 0.35, 0.6)) + "%"; } });
      if (capEl) rise(capEl, t, 0.6 + cs.length * 0.35 + 0.5, { dy: 30, dur: 0.4 });
      if (note2) note2.style.opacity = ease.out(seg(t, dur - 1.0, 0.4)) * 0.85;
    },
  };
}
