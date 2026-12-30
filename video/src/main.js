// The engine. ?ep=<episode id>&ar=9x16|16x9. Every frame is a pure function of time, so renders are exactly repeatable.
import { clamp, ease, seg } from "./lib/ease.js";
import { h, logoTile } from "./lib/dom.js";
import * as templates from "./templates/index.js";

const q = new URLSearchParams(location.search);
const epId = q.get("ep") || "intro";
const ar = q.get("ar") === "16x9" ? "16x9" : "9x16";
const land = ar === "16x9";
const W = land ? 1920 : 1080, H = land ? 1080 : 1920;
Object.assign(document.documentElement.style, { width: W + "px", height: H + "px" });
Object.assign(document.body.style, { width: W + "px", height: H + "px" });
document.documentElement.dataset.ar = ar;
const stage = document.getElementById("stage");
Object.assign(stage.style, { width: W + "px", height: H + "px" });

const epFull = (await import(`./episodes/${epId}.js`)).default;
const isCover = q.get("cover") === "1";
const ep = isCover ? { ...epFull, scenes: [{ t: "cover", ...epFull.cover, day: epFull.day, audience: epFull.audience }] } : epFull;
const ctx = { W, H, land, ar, day: ep.day, audience: ep.audience, ep };
const TRANSITION = 0.36;

const layers = ep.scenes.map((spec, i) => {
  const layer = h("div", { class: "layer", style: { zIndex: i + 1 } });
  stage.append(layer);
  const make = templates[spec.t];
  if (!make) throw new Error(`unknown template "${spec.t}" in ${epId}`);
  const scene = make(ctx, layer, spec);
  layer.style.background = scene.bg;
  return { layer, ...scene };
});
let at = 0;
for (const s of layers) { s.start = at; at += s.dur; }
const TOTAL = at;

// Series badge on every frame, plus a one-line audience tag at the start so the right people stop.
const chip = h("div", { style: { position: "absolute", zIndex: 100, left: land ? "110px" : "90px", top: land ? "56px" : "196px", display: "flex", alignItems: "center", gap: "16px", fontFamily: "Jakarta, sans-serif" } },
  h("div", { style: { display: "flex", alignItems: "center", gap: "14px", background: "#fffdf6", color: "#123458", padding: "10px 26px 10px 12px", borderRadius: "999px", fontWeight: 800, fontSize: "28px", letterSpacing: ".04em", boxShadow: "0 6px 20px rgba(18,52,88,.18)" } },
    logoTile(44), ep.day ? `Day ${String(ep.day).padStart(2, "0")} of 30` : "Launch"));
const aud = h("div", { style: { position: "absolute", zIndex: 100, left: land ? "110px" : "90px", top: land ? "124px" : "264px", fontFamily: "Jakarta, sans-serif", fontWeight: 800, fontSize: land ? "26px" : "24px", letterSpacing: ".07em", textTransform: "uppercase", opacity: 0 } }, ep.audienceTag || "");
if (!isCover) stage.append(chip, aud);

// Sound cues: a whoosh as each scene wipes in, plus whatever the scenes ask for.
const cues = [];
layers.forEach((s, i) => { if (i > 0) cues.push({ t: s.start, k: "whoosh" }); for (const c of s.cues || []) cues.push({ t: s.start + c.t, k: c.k, v: c.v }); });
window.__meta = { id: epId, ar, total: TOTAL, cues, bounds: layers.map((s) => s.start), music: ep.music, day: ep.day };
window.__total = TOTAL;

window.renderAt = (t) => {
  t = clamp(t, 0, TOTAL - 1e-6);
  layers.forEach((s, i) => {
    const local = t - s.start;
    const last = i === layers.length - 1;
    const visible = local >= 0 && (last ? true : t < s.start + s.dur + TRANSITION);
    s.layer.style.display = visible ? "block" : "none";
    if (!visible) return;
    const entering = i > 0 && local < TRANSITION;
    s.layer.style.clipPath = entering ? `inset(${(1 - ease.inOut(seg(local, 0, TRANSITION))) * 100}% 0 0 0)` : "none";
    s.update(Math.min(local, s.dur));
  });
  aud.style.opacity = ep.audienceTag ? clamp(Math.min(t / 0.3, (3.4 - t) / 0.4)) * 0.9 : 0;
  // audience tag colour follows the scene underneath it
  const cur = layers.findLast((s) => t >= s.start) || layers[0];
  aud.style.color = cur.bg === "#123458" ? "#8fc9c6" : "#1f6a73";
};
window.renderAt(isCover ? 0.5 : 0);
document.fonts.ready.then(() => { window.__ready = true; });
