import { h, put, icon, ease, seg, lerp, scaffold, serif, foot, rise, rich, mountArt, C } from "../kit.js";

/** A list that builds itself, item by item. mode: "check" | "number" | "timeline" (icons joined by a line). */
export default function list(ctx, root, s) {
  const { title, items, mode = "check", foot: note, bg = "lime", step = 0.6, badge: badgeN, hold = 1.2, itemSize } = s;
  const L = scaffold(ctx, root, { bg });
  const { P, S } = L;
  const dur = s.dur ?? 0.9 + items.length * step + hold;
  const head = h("div", { style: serif(S.h1 * (title.length > 26 ? 0.86 : 1)) }, ...String(title).split("*").map((p, i) => (i % 2 ? h("em", { style: { color: P.em } }, p) : p)));
  const art = mountArt(s.art, P, items.length >= 5 ? 520 : items.length === 4 ? 600 : 680);
  if (art) L.a.append(art.el);
  L.a.append(head);
  const isel = itemSize ?? (ctx.land ? S.body : S.body * 1.04);
  const nodes = items.map((it, i) => {
    const t1 = typeof it === "string" ? it : it.t, sub = typeof it === "string" ? null : it.s, ic = typeof it === "string" ? null : it.ic;
    const dot = h("div", { style: { width: "92px", height: "92px", borderRadius: "46px", flex: "none", display: "grid", placeItems: "center", border: `6px solid ${C.teal}`, background: mode === "number" ? C.teal : P.dark ? C.navy : C.card, color: mode === "number" ? "#fff" : C.teal, ...(mode === "number" ? serif(54) : {}) } },
      mode === "number" ? String(i + 1) : icon(ic || (mode === "timeline" ? "pin" : "check"), 50, "currentColor", mode === "timeline" ? 2 : 3));
    const text = h("div", { style: { display: "flex", flexDirection: "column", gap: "4px", minWidth: 0 } }, h("div", { style: { fontSize: isel + "px", fontWeight: 700, lineHeight: 1.12 } }, ...rich(t1, P)), ...(sub ? [h("div", { style: { fontSize: S.small * 0.92 + "px", fontWeight: 500, color: P.muted, lineHeight: 1.25 } }, ...rich(sub, P))] : []));
    const row = h("div", { style: { display: "flex", alignItems: "center", gap: "34px" } }, dot, text);
    return { row, dot, text };
  });
  const col = h("div", { style: { position: "relative", display: "flex", flexDirection: "column", gap: mode === "timeline" ? "40px" : "30px" } });
  if (mode === "timeline") { const line = h("div", { style: { position: "absolute", left: "43px", top: "46px", bottom: "46px", width: "8px", borderRadius: "4px", background: P.track } }); col.append(line); }
  nodes.forEach((n) => col.append(n.row));
  L.b.append(col);
  const note2 = note ? foot(note, P, S) : null;
  if (note2) (ctx.land ? L.a : L.b).append(note2);
  return {
    dur, bg: P.bg, cues: items.map((_, i) => ({ t: 0.6 + i * step, k: mode === "number" ? "pop" : "chime" })),
    update(t) {
      if (art) art.update(t);
      rise(head, t, 0.05, { dy: 36, dur: 0.35 });
      nodes.forEach((n, i) => {
        const at = 0.6 + i * step, k = ease.back(seg(t, at, 0.45));
        put(n.row, { o: ease.out(seg(t, at, 0.25)), x: (1 - k) * 90 });
        put(n.dot, { s: 1 + (t > at && t < at + 0.4 ? Math.sin(seg(t, at, 0.4) * Math.PI) * 0.16 : 0) });
      });
      if (note2) note2.style.opacity = ease.out(seg(t, 0.8 + items.length * step, 0.4)) * 0.85;
    },
  };
}
