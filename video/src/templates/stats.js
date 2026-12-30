import { h, put, ease, seg, lerp, scaffold, serif, foot, rise, fmt, mountArt, C } from "../kit.js";

/** Two to four counters side by side (or stacked on a phone). */
export default function stats(ctx, root, s) {
  const { title, tiles, foot: note, dur = 3.6, bg = "navy" } = s;
  const L = scaffold(ctx, root, { bg });
  const { P, S } = L;
  const head = h("div", { style: serif(S.h1) }, ...String(title).split("*").map((p, i) => (i % 2 ? h("em", { style: { color: P.em } }, p) : p)));
  const art = mountArt(s.art, P, s.artW ?? 620);
  L.a.append(...(art ? [art.el] : []), head);
  const ts = tiles.map((tl) => {
    const num = h("div", { style: serif(tiles.length > 2 && !ctx.land ? 150 : 170, { color: P.dark ? C.lime : C.navy, whiteSpace: "nowrap" }) }, "");
    const el = h("div", { style: { background: P.dark ? "rgba(230,238,201,.08)" : C.card, border: `2px solid ${P.dark ? "rgba(230,238,201,.2)" : "transparent"}`, borderRadius: "40px", padding: "30px 42px", display: "flex", flexDirection: "column", gap: "6px" } }, num, h("div", { style: { fontSize: S.small + "px", fontWeight: 700, color: P.muted, lineHeight: 1.25 } }, tl.label));
    return { el, num, tl };
  });
  L.b.append(...ts.map((x) => x.el));
  const note2 = note ? foot(note, P, S) : null; if (note2) (ctx.land ? L.a : L.b).append(note2);
  return {
    dur, bg: P.bg, cues: ts.map((_, i) => ({ t: 0.5 + i * 0.4, k: "tick" })).concat([{ t: 1.8, k: "impact" }]),
    update(t) {
      if (art) art.update(t);
      rise(head, t, 0.05, { dy: 36, dur: 0.35 });
      ts.forEach((x, i) => { const at = 0.45 + i * 0.4; rise(x.el, t, at, { dy: 50, dur: 0.4 });
        const k = ease.expo(seg(t, at + 0.1, 1.1)); x.num.textContent = (x.tl.prefix || "") + fmt(lerp(x.tl.from ?? 0, x.tl.to, k), x.tl.decimals || 0) + (x.tl.suffix || ""); });
      if (note2) note2.style.opacity = ease.out(seg(t, dur - 1.0, 0.4)) * 0.85;
    },
  };
}
