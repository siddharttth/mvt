import { h, put, ease, seg, scaffold, serif, foot, rise, pill, mountArt, C } from "../kit.js";

/** Kinetic type: big words that pop in one by one. Write *word* to colour a word. */
export default function statement(ctx, root, s) {
  const { lines, foot: note, dur = 2.6, bg = "navy", tag, size, align = "left" } = s;
  const L = scaffold(ctx, root, { bg, split: false });
  const { P, S } = L;
  L.frame.style.justifyContent = "center";
  const fs = size ?? (ctx.land ? S.h1 * 1.2 : S.h1 * 1.12);
  const tagEl = tag ? pill(tag, C.teal, "#fff", ctx.land ? 30 : 34) : null;
  const words = [];
  const block = h("div", { style: { display: "flex", flexDirection: "column", gap: "6px", textAlign: align, alignItems: align === "center" ? "center" : "flex-start" } });
  lines.forEach((line) => {
    const row = h("div", { style: { ...serif(fs), display: "flex", flexWrap: "wrap", columnGap: fs * 0.22 + "px", justifyContent: align === "center" ? "center" : "flex-start" } });
    String(line).split("*").forEach((seg_, i) => seg_.split(" ").filter(Boolean).forEach((w) => {
      if (/^[.,!?:;]+$/.test(w) && words.length) { words[words.length - 1].textContent += w; return; } // keep punctuation attached to its word
      const el = h("span", { style: { display: "inline-block", color: i % 2 ? P.em : P.fg, fontStyle: i % 2 ? "italic" : "normal" } }, w);
      words.push(el); row.append(el);
    }));
    block.append(row);
  });
  const note2 = note ? foot(note, P, S) : null;
  const art = mountArt(s.art, P, s.artW ?? 780);
  L.a.append(...(tagEl ? [tagEl] : []), ...(art ? [art.el] : []), block, ...(note2 ? [note2] : []));
  const per = Math.min(0.16, 1.4 / words.length);
  return {
    dur, bg: P.bg, cues: words.map((_, i) => ({ t: 0.04 + i * per, k: i % 2 ? "tick" : "pop" })).filter((_, i) => i % 3 === 0),
    update(t) {
      if (tagEl) put(tagEl, { o: 1 });
      if (art) art.update(t);
      words.forEach((w, i) => { const at = 0.04 + i * per, k = ease.back(seg(t, at, 0.32)); put(w, { o: ease.out(seg(t, at, 0.16)), y: (1 - k) * 46, s: 0.86 + 0.14 * k }); });
      if (note2) note2.style.opacity = ease.out(seg(t, 0.04 + words.length * per + 0.2, 0.4)) * 0.85;
    },
  };
}
