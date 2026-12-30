import { h, put, logoTile, ease, seg, lerp, scaffold, serif, foot, rise, pill, C } from "../kit.js";

/** Call to action, series hook for tomorrow, and the disclaimer. */
export default function cta(ctx, root, s) {
  const { share, line = "Share your case. It's free.", handle = "@__curavia  ·  link in bio", next, dur = 3.8, disclaimer = "Curavia arranges and coordinates your stay. Treatment is given by the hospital. Prices are indicative, procedure only.", bg = "navy" } = s;
  const day = ctx.day;
  const L = scaffold(ctx, root, { bg, split: false });
  const { P, S } = L;
  L.frame.style.justifyContent = "center"; L.frame.style.alignItems = "center"; L.a.style.alignItems = "center"; L.a.style.textAlign = "center"; L.a.style.gap = ctx.land ? "22px" : "30px";
  const logo = logoTile(ctx.land ? 170 : 210);
  const word = h("div", { style: serif(ctx.land ? 150 : 190, { color: C.lime }) }, "Curavia");
  const tag = h("div", { style: serif(ctx.land ? 70 : 80, { color: C.mint, fontStyle: "italic" }) }, "Where care crosses borders");
  const shareEl = share ? h("div", { style: serif(ctx.land ? 52 : 58, { color: C.lime }) }, "Send this to ", h("em", { style: { color: C.mint } }, share), ".") : null;
  const btn = h("div", { style: { display: "inline-flex", background: C.teal, color: "#fff", fontWeight: 800, fontSize: (ctx.land ? 46 : 54) + "px", padding: ctx.land ? "30px 64px" : "38px 74px", borderRadius: "999px" } }, line);
  const handleEl = h("div", { style: { fontSize: (ctx.land ? 42 : 48) + "px", fontWeight: 800, color: C.lime } }, handle);
  const nextEl = next ? h("div", { style: { display: "inline-flex", alignItems: "center", gap: "14px", fontSize: (ctx.land ? 32 : 34) + "px", fontWeight: 700, color: C.navy, background: C.lime, padding: "14px 34px", borderRadius: "999px" } }, next.startsWith("!") ? next.slice(1) : day ? `Day ${String(day + 1).padStart(2, "0")} tomorrow: ${next}` : next) : null;
  const disc = foot(disclaimer, P, S); disc.style.textAlign = "center"; disc.style.maxWidth = ctx.land ? "1100px" : "820px";
  L.a.append(logo, word, tag, ...(shareEl ? [shareEl] : []), btn, handleEl, ...(nextEl ? [nextEl] : []), disc);
  return {
    dur, bg: P.bg, cues: [{ t: 0.05, k: "impact" }, { t: 0.95, k: "chime" }],
    update(t) {
      put(logo, { o: ease.out(seg(t, 0.05, 0.3)), s: lerp(0.6, 1, ease.back(seg(t, 0.05, 0.55))) });
      rise(word, t, 0.2, { dy: 50, dur: 0.4 }); rise(tag, t, 0.5, { dy: 30, dur: 0.4 }); if (shareEl) rise(shareEl, t, 0.75, { dy: 26, dur: 0.4 });
      put(btn, { o: ease.out(seg(t, 0.9, 0.25)), s: lerp(0.8, 1, ease.back(seg(t, 0.9, 0.5))) });
      const pulse = (Math.sin((t - 1.4) * 5) * 0.5 + 0.5) * (t > 1.4 ? 1 : 0);
      btn.style.boxShadow = `0 0 0 ${pulse * 26}px rgba(143,201,198,${0.35 * (1 - pulse)})`;
      rise(handleEl, t, 1.3, { dy: 24, dur: 0.35 }); if (nextEl) rise(nextEl, t, 1.6, { dy: 24, dur: 0.35 });
      disc.style.opacity = ease.out(seg(t, 1.9, 0.4)) * 0.8;
    },
  };
}
