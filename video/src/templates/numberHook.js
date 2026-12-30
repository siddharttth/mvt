import { h, put, ease, seg, lerp, scaffold, serif, foot, rise, pill, fmt, rich, C } from "../kit.js";

/** A huge number that counts up. The classic first scene: a tag, a lead line, the number, what it measures. */
export default function numberHook(ctx, root, s) {
  const { tag = "POV", lead, from = 0, to, decimals = 0, prefix = "", suffix = "", unit, sub, foot: note, dur = 3.2, bg = "navy", count = 1.7 } = s;
  const L = scaffold(ctx, root, { bg, split: ctx.land });
  const { P, S } = L;
  const tagEl = pill(tag, C.teal, "#fff", ctx.land ? 30 : 36);
  const leadEl = h("div", { style: serif(S.h1 * 0.92) }, ...rich(lead, P));
  const finalText = prefix + fmt(to, decimals) + suffix;
  const avail = ctx.land ? 780 : 900;
  const size = Math.min(S.num, avail / (finalText.length * 0.5));
  const num = h("div", { style: { ...serif(size), lineHeight: 0.95, whiteSpace: "nowrap", color: P.fg } }, prefix + fmt(from, decimals) + suffix);
  const unitEl = unit ? h("div", { style: serif(S.h1 * 1.1, { fontStyle: "italic", color: P.em }) }, ...rich(unit, P)) : null;
  const subEl = sub ? h("div", { style: serif(S.h1 * 0.82) }, ...rich(sub, P)) : null;
  const note2 = note ? foot(note, P, S) : null;
  if (ctx.land) { L.a.append(tagEl, leadEl, ...(subEl ? [subEl] : []), ...(note2 ? [note2] : [])); L.b.append(num, ...(unitEl ? [unitEl] : [])); }
  else { L.a.append(tagEl, leadEl, num, ...(unitEl ? [unitEl] : []), ...(subEl ? [subEl] : []), ...(note2 ? [note2] : [])); }
  const ticks = Array.from({ length: 10 }, (_, i) => ({ t: 0.2 + (i / 10) * (count - 0.2), k: "tick" }));
  return {
    dur, bg: P.bg, cues: [...ticks, { t: 0.15 + count, k: "impact" }],
    update(t) {
      put(tagEl, { o: 1 }); rise(leadEl, t, 0, { dy: 30, dur: 0.3 });
      const k = ease.out(seg(t, 0.15, count));
      num.textContent = prefix + fmt(lerp(from, to, k), decimals) + suffix;
      const hit = seg(t, 0.15 + count, 0.35); put(num, { s: 1 + Math.sin(hit * Math.PI) * 0.07 });
      if (unitEl) rise(unitEl, t, 0.4, { dy: 30, dur: 0.3 });
      if (subEl) rise(subEl, t, 1.2, { dy: 40, dur: 0.4 });
      if (note2) note2.style.opacity = ease.out(seg(t, 2.0, 0.4)) * 0.85;
    },
  };
}
