import { h, put, ease, seg, lerp, scaffold, serif, foot, rise, pill, C } from "../kit.js";

/** MYTH is struck through, the card flips, FACT lands. The most shareable format there is. */
export default function mythFact(ctx, root, s) {
  const { myth, fact, source, dur = 4.2, bg = "lime", flipAt = 1.6 } = s;
  const L = scaffold(ctx, root, { bg, split: false });
  const { P, S } = L;
  L.frame.style.justifyContent = "center";
  const w = ctx.land ? 1240 : 860;
  const card = (bgc, fg, tagText, tagBg, text, isMyth) => h("div", { style: { position: "absolute", inset: "0", background: bgc, color: fg, borderRadius: "56px", padding: ctx.land ? "56px 70px" : "64px 56px", display: "flex", flexDirection: "column", gap: "30px", justifyContent: "center", backfaceVisibility: "hidden", boxShadow: "0 40px 90px rgba(18,52,88,.22)" } },
    pill(tagText, tagBg, "#fff", 34), h("div", { style: serif((ctx.land ? S.h2 : S.h2 * 1.12) * (text.length > 70 ? 0.82 : 1), { textDecoration: isMyth ? "line-through" : "none", textDecorationThickness: "6px", textDecorationColor: C.teal }) }, ...String(text).split("*").map((p, i) => (i % 2 ? h("em", { style: { color: isMyth ? C.sky : C.mint } }, p) : p))));
  const mythCard = card(C.card, C.navy, "Myth", "#7a8a86", myth, true), factCard = card(C.navy, C.lime, "Fact", C.teal, fact, false);
  const stack = h("div", { style: { position: "relative", width: w + "px", maxWidth: "100%", height: ctx.land ? "560px" : "700px", alignSelf: "center" } }, mythCard, factCard);
  const note2 = source ? foot(source, P, S) : null;
  L.a.append(stack, ...(note2 ? [note2] : []));
  return {
    dur, bg: P.bg, cues: [{ t: 0.3, k: "pop" }, { t: flipAt, k: "whoosh" }, { t: flipAt + 0.35, k: "chime" }],
    update(t) {
      put(stack, { o: ease.out(seg(t, 0.05, 0.3)), y: (1 - ease.out(seg(t, 0.05, 0.4))) * 60 });
      const f = ease.inOut(seg(t, flipAt, 0.5));
      mythCard.style.transform = `rotateX(${f * 90}deg)`; mythCard.style.opacity = f < 1 ? 1 : 0;
      factCard.style.transform = `rotateX(${(1 - f) * -90}deg)`; factCard.style.opacity = f > 0 ? 1 : 0;
      mythCard.style.transformOrigin = factCard.style.transformOrigin = "50% 50%";
      stack.style.perspective = "1800px";
      if (note2) note2.style.opacity = ease.out(seg(t, flipAt + 0.8, 0.4)) * 0.85;
    },
  };
}
