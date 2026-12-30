import { h, put, ease, seg, lerp, scaffold, serif, foot, rise, pill, fmt, rich, C } from "../kit.js";
import { makeArt } from "../art/index.js";

/**
 * The hook: a moving illustration fills the frame from the very first frame, with a big headline and (optionally) a counter.
 * Visible at frame 0, punched in for half a second, with a sting on the first beat.
 */
export default function hero(ctx, root, s) {
  const { art, lines, counter, sub, foot: note, dur = 3.4, bg = "navy", artW = s.counter ? 800 : 980, tag, sting = true, cues = [] } = s;
  const L = scaffold(ctx, root, { bg, split: false });
  const { P, S } = L;
  L.frame.style.gap = "26px"; L.a.style.gap = "22px"; L.a.style.alignItems = "center"; L.a.style.textAlign = "center";
  const aud = ctx.ep.audienceTag ? pill(ctx.ep.audienceTag, P.dark ? "rgba(143,201,198,.18)" : "rgba(53,133,142,.16)", P.dark ? C.mint : C.deep, 25) : null;
  if (aud) { aud.style.letterSpacing = ".05em"; aud.style.whiteSpace = "nowrap"; aud.style.padding = "12px 28px"; aud.style.alignSelf = "center"; }
  const a = makeArt(art, { dark: P.dark, width: artW });
  const artBox = h("div", { style: { width: artW + "px", alignSelf: "center", flex: "none", marginBottom: "14px" } }, a.el);
  const tagEl = tag ? pill(tag, C.teal, "#fff", 30) : null; if (tagEl) tagEl.style.alignSelf = "center";
  let num = null, unit = null;
  if (counter) {
    const fin = (counter.prefix || "") + fmt(counter.to, counter.decimals || 0) + (counter.suffix || "");
    const size = Math.min(230, 880 / (fin.length * 0.5));
    num = h("div", { style: { ...serif(size, { color: P.dark ? C.lime : C.navy, lineHeight: 0.95, whiteSpace: "nowrap" }) } }, (counter.prefix || "") + fmt(counter.from ?? 0, counter.decimals || 0) + (counter.suffix || ""));
    if (counter.label) unit = h("div", { style: serif(76, { color: P.em, fontStyle: "italic" }) }, ...rich(counter.label, P));
  }
  const fs = counter ? 84 : 118;
  const head = lines ? h("div", { style: { ...serif(fs), display: "flex", flexDirection: "column", alignItems: "center" } }, ...lines.map((l) => h("div", {}, ...rich(l, P)))) : null;
  const subEl = sub ? h("div", { style: { fontSize: "40px", fontWeight: 700, color: P.muted, maxWidth: "820px", lineHeight: 1.25 } }, ...rich(sub, P)) : null;
  const note2 = note ? foot(note, P, S) : null; if (note2) note2.style.textAlign = "center";
  L.a.append(...[aud, tagEl, artBox, num, unit, head, subEl, note2].filter(Boolean));
  const count = counter?.count ?? 1.6;
  return {
    dur, bg: P.bg, cues: [...(sting ? [{ t: 0, k: "impact" }] : []), ...(counter ? Array.from({ length: 8 }, (_, i) => ({ t: 0.25 + (i / 8) * count, k: "tick" })) : []), ...cues],
    update(t) {
      const punch = 1 + 0.07 * (1 - ease.out(seg(t, 0, 0.5)));
      L.frame.style.transform = `scale(${punch})`;
      if (aud) put(aud, { o: 1 });
      a.update(t + 0.3);
      if (tagEl) put(tagEl, { o: 1 });
      if (num) { const k = ease.out(seg(t, 0.2, count)); num.textContent = (counter.prefix || "") + fmt(lerp(counter.from ?? 0, counter.to, k), counter.decimals || 0) + (counter.suffix || ""); put(num, { s: 1 + Math.sin(seg(t, 0.2 + count, 0.35) * Math.PI) * 0.06 }); }
      if (unit) rise(unit, t, 0.35, { dy: 24, dur: 0.3 });
      if (head) { const k = ease.out(seg(t, 0, 0.3)); put(head, { o: 0.65 + 0.35 * k, y: (1 - k) * 36 }); }
      if (subEl) rise(subEl, t, 0.9, { dy: 24, dur: 0.35 });
      if (note2) note2.style.opacity = ease.out(seg(t, 1.6, 0.4)) * 0.9;
    },
  };
}
