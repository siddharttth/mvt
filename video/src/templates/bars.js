import { h, put, ease, seg, scaffold, serif, foot, rise, fmt, C } from "../kit.js";

/** Ranges drawn as bars on one shared scale, in groups. Colour "a" is the home price, "b" is India. */
export default function bars(ctx, root, s) {
  const { title, groups, max, prefix = "$", suffix = "", foot: note, dur = 3.8, bg = "navy" } = s;
  const L = scaffold(ctx, root, { bg });
  const { P, S } = L;
  const col = (k) => (k === "a" ? (P.dark ? C.lime : C.navy) : (P.dark ? C.mint : C.teal));
  const head = h("div", { style: serif(S.h1) }, ...String(title).split("*").map((p, i) => (i % 2 ? h("em", { style: { color: P.em } }, p) : p)));
  L.a.append(head);
  const bw = ctx.land ? 820 : 900;
  const built = groups.map((g) => {
    const gt = g.title ? h("div", { style: serif(S.h2 * 0.9) }, g.title) : null;
    const rows = g.rows.map((r) => {
      const bar = h("div", { style: { position: "absolute", top: "0", height: "100%", borderRadius: "18px", background: col(r.c) } });
      const track = h("div", { style: { position: "relative", height: "36px", borderRadius: "18px", background: P.track } }, bar);
      const lo = r.lo ?? 0;
      const val = r.hi == null || r.hi === lo ? `${prefix}${fmt(lo)}${suffix}` : `${prefix}${fmt(lo)}–${fmt(r.hi)}${suffix}`;
      const head2 = h("div", { style: { display: "flex", justifyContent: "space-between", fontSize: S.small * 1.05 + "px", fontWeight: 700, marginBottom: "10px" } }, h("span", {}, r.label), h("span", { style: { color: col(r.c), fontWeight: 800 } }, val));
      const row = h("div", { style: { width: bw + "px", maxWidth: "100%" } }, head2, track);
      return { row, bar, lo: r.hi == null ? 0 : lo, hi: r.hi ?? lo };
    });
    const g2 = h("div", { style: { display: "flex", flexDirection: "column", gap: "20px" } }, ...(gt ? [gt] : []), ...rows.map((r) => r.row));
    L.b.append(g2);
    return { g2, rows };
  });
  const note2 = note ? foot(note, P, S) : null;
  (ctx.land ? L.a : L.b).append(...(note2 ? [note2] : []));
  const per = Math.min(1.25, (dur - 1.2) / groups.length);
  return {
    dur, bg: P.bg, cues: groups.map((_, i) => ({ t: 0.6 + i * per, k: "pop" })).concat([{ t: 0.7, k: "tick" }]),
    update(t) {
      rise(head, t, 0.05, { dy: 36, dur: 0.35 });
      built.forEach((g, gi) => {
        const base = 0.5 + gi * per; rise(g.g2, t, base, { dy: 30, dur: 0.3 });
        g.rows.forEach((r, ri) => { const k = ease.out(seg(t, base + 0.25 + ri * 0.3, 0.8)); r.bar.style.left = (r.lo / max) * 100 + "%"; r.bar.style.width = ((r.hi - r.lo) / max) * 100 * k + "%"; if (r.hi === r.lo) r.bar.style.width = (r.hi / max) * 100 * k + "%"; });
      });
      if (note2) note2.style.opacity = ease.out(seg(t, dur - 1.1, 0.4)) * 0.85;
    },
  };
}
