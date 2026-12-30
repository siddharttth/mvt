import { h, put, ease, seg, lerp, scaffold, serif, rise, pill, rich, C } from "../kit.js";

/** A real choice for the comments. Two big options, "Comment A or B". Not spam: a genuine question tied to the topic. */
export default function poll(ctx, root, s) {
  const { q, a, b, dur = 2.8, bg = "lime" } = s;
  const L = scaffold(ctx, root, { bg, split: false });
  const { P, S } = L;
  L.a.style.gap = "34px";
  const tag = pill("Your turn", C.teal, "#fff", 32);
  const qEl = h("div", { style: serif(104) }, ...rich(q, P));
  const opt = (letter, text, fill, fg) => h("div", { style: { display: "flex", alignItems: "center", gap: "30px", padding: "30px 40px", borderRadius: "48px", background: fill, color: fg, boxShadow: "0 24px 60px rgba(18,52,88,.18)" } },
    h("div", { style: { ...serif(120), width: "120px", height: "120px", borderRadius: "60px", display: "grid", placeItems: "center", background: P.dark ? C.lime : C.navy, color: P.dark ? C.navy : C.lime, flex: "none", fontSize: "84px" } }, letter), h("div", { style: { fontSize: "50px", fontWeight: 800, lineHeight: 1.12 } }, text));
  const A = opt("A", a, C.card, C.navy), B = opt("B", b, C.navy, C.lime);
  const hint = h("div", { style: { fontSize: "42px", fontWeight: 800, color: P.em, letterSpacing: ".02em" } }, "Comment A or B below");
  L.a.append(tag, qEl, A, B, hint);
  return {
    dur, bg: P.bg, cues: [{ t: 0.1, k: "pop" }, { t: 0.7, k: "pop" }, { t: 1.0, k: "chime" }],
    update(t) {
      put(tag, { o: 1 }); rise(qEl, t, 0.05, { dy: 40, dur: 0.35 });
      [A, B].forEach((el, i) => { const k = ease.back(seg(t, 0.5 + i * 0.3, 0.5)); put(el, { o: ease.out(seg(t, 0.5 + i * 0.3, 0.2)), x: (i ? 1 : -1) * (1 - k) * 380, s: 1 + (t > 1.5 ? Math.sin((t - 1.5) * 5 + i * 3) * 0.015 : 0) }); });
      rise(hint, t, 1.2, { dy: 20, dur: 0.3 });
    },
  };
}
