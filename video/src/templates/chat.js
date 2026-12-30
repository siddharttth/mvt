import { h, put, icon, logoTile, ease, seg, lerp, scaffold, serif, foot, rise, pill, badge, C } from "../kit.js";

/** A phone chat that fills itself in: the patient talks to the Curavia team. */
export default function chat(ctx, root, s) {
  const { title, pillText, bubbles, foot: note, dur, bg = "lime", n } = s;
  const L = scaffold(ctx, root, { bg });
  const { P, S } = L;
  const head = h("div", { style: serif(S.h1) }, ...String(title).split("*").map((p, i) => (i % 2 ? h("em", { style: { color: P.em } }, p) : p)));
  const badgeEl = n ? badge(n) : null;
  const pillEl = pillText ? pill(pillText, C.navy, C.lime, ctx.land ? 30 : 38) : null;
  L.a.append(...(badgeEl ? [badgeEl] : []), head, ...(pillEl ? [pillEl] : []));
  const phone = h("div", { style: { background: C.card, borderRadius: "46px", boxShadow: "0 40px 90px rgba(18,52,88,.25)", width: ctx.land ? "760px" : "820px", maxWidth: "100%", alignSelf: ctx.land ? "center" : "center", overflow: "hidden", color: C.navy } });
  const top = h("div", { style: { display: "flex", alignItems: "center", gap: "20px", padding: "30px 40px", borderBottom: "2px solid #e3e7d3" } }, logoTile(58), h("div", { style: { fontWeight: 800, fontSize: "36px" } }, "Curavia team"), h("div", { style: { marginLeft: "auto", display: "flex", alignItems: "center", gap: "10px", fontWeight: 700, fontSize: "26px", color: C.teal } }, h("span", { style: { width: "16px", height: "16px", borderRadius: "8px", background: C.teal } }), "online"));
  const body = h("div", { style: { display: "flex", flexDirection: "column", gap: "22px", padding: "36px 40px 44px" } });
  const bs = bubbles.map((b) => {
    const you = b.from === "you";
    const content = b.file ? h("span", { style: { display: "inline-flex", alignItems: "center", gap: "16px" } }, icon("report", 46, "#fff"), b.file, h("span", { style: { display: "inline-grid", placeItems: "center", width: "44px", height: "44px", borderRadius: "22px", background: C.lime } }, icon("check", 28, C.navy, 3))) : b.text;
    const el = h("div", { style: { alignSelf: you ? "flex-end" : "flex-start", maxWidth: "78%", padding: "24px 32px", borderRadius: "32px", fontSize: "37px", lineHeight: 1.25, fontWeight: 600, background: you ? C.teal : C.tint, color: you ? "#fff" : C.navy, opacity: 0 } }, content);
    body.append(el); return el;
  });
  phone.append(top, body); L.b.append(phone);
  const total = dur ?? 1 + bubbles.length * 0.75 + 0.9;
  const note2 = note ? foot(note, P, S) : null; if (note2) L.a.append(note2);
  return {
    dur: total, bg: P.bg, cues: bubbles.map((b, i) => ({ t: 0.8 + i * 0.75, k: b.from === "you" ? "pop" : "chime" })),
    update(t) {
      if (badgeEl) put(badgeEl, { o: ease.out(seg(t, 0.02, 0.3)), s: lerp(0.4, 1, ease.back(seg(t, 0.02, 0.45))) });
      rise(head, t, 0.08, { dy: 36, dur: 0.35 }); if (pillEl) rise(pillEl, t, 0.3, { dy: 24, dur: 0.3 });
      put(phone, { o: ease.out(seg(t, 0.2, 0.3)), y: (1 - ease.out(seg(t, 0.2, 0.5))) * 110 });
      bs.forEach((el, i) => { const at = 0.8 + i * 0.75, k = ease.back(seg(t, at, 0.4)); put(el, { o: ease.out(seg(t, at, 0.18)), y: (1 - k) * 34, s: lerp(0.9, 1, k) }); });
      if (note2) note2.style.opacity = ease.out(seg(t, total - 1.0, 0.4)) * 0.85;
    },
  };
}
