import { h, put, icon, ease, seg, lerp, scaffold, serif, foot, rise, C } from "../kit.js";

/** Two columns: how it is now vs how it could be. Left fades; right glows. */
export default function versus(ctx, root, s) {
  const { title, left, right, foot: note, dur, bg = "lime", step = 0.55 } = s;
  const L = scaffold(ctx, root, { bg, split: false });
  const { P, S } = L;
  const head = h("div", { style: serif(S.h1) }, ...String(title).split("*").map((p, i) => (i % 2 ? h("em", { style: { color: P.em } }, p) : p)));
  const mk = (side, dark) => {
    const good = side.good ?? dark;
    const rows = side.items.map((txt) => h("div", { style: { display: "flex", alignItems: "center", gap: "22px", fontSize: (ctx.land ? 38 : 40) + "px", fontWeight: 700, lineHeight: 1.15, opacity: 0 } },
      h("span", { style: { flex: "none", width: "58px", height: "58px", borderRadius: "29px", display: "grid", placeItems: "center", background: good ? C.teal : "#8a9a9c", color: "#fff" } }, icon(good ? "check" : "x", 34, "#fff", 3.2)), txt));
    const el = h("div", { style: { flex: "1 1 0", background: dark ? C.navy : C.card, color: dark ? C.lime : C.navy, borderRadius: "44px", padding: "40px 40px", display: "flex", flexDirection: "column", gap: "26px", opacity: 0, boxShadow: dark ? "0 30px 80px rgba(18,52,88,.3)" : "none" } },
      h("div", { style: serif(S.h2 * 0.9, { color: dark ? C.mint : C.navy }) }, side.h), ...rows);
    return { el, rows };
  };
  const l = mk(left, false), r = mk(right, true);
  const wrap = h("div", { style: { display: "flex", flexDirection: ctx.land ? "row" : "column", gap: "30px" } }, l.el, r.el);
  const note2 = note ? foot(note, P, S) : null;
  L.a.append(head, wrap, ...(note2 ? [note2] : []));
  const n = Math.max(left.items.length, right.items.length), total = dur ?? 1.6 + n * step * 2 + 1;
  return {
    dur: total, bg: P.bg, cues: [{ t: 0.4, k: "pop" }, { t: 0.4 + (1.1 + n * step), k: "whoosh" }],
    update(t) {
      rise(head, t, 0.05, { dy: 36, dur: 0.35 });
      rise(l.el, t, 0.35, { dy: 50, dur: 0.4 });
      l.rows.forEach((x, i) => rise(x, t, 0.7 + i * step * 0.6, { dy: 24, dur: 0.3 }));
      const rs = 0.7 + n * step * 0.6 + 0.5;
      rise(r.el, t, rs - 0.2, { dy: 60, dur: 0.45 });
      r.rows.forEach((x, i) => rise(x, t, rs + 0.2 + i * step * 0.8, { dy: 24, dur: 0.3 }));
      l.el.style.opacity = Math.min(parseFloat(l.el.style.opacity || 1), 1) * (t > rs ? 0.55 : 1);
      if (note2) note2.style.opacity = ease.out(seg(t, total - 1.0, 0.4)) * 0.85;
    },
  };
}
