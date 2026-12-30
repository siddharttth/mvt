import { clamp, ease, seg } from "./lib/ease.js";
import hook from "./scenes/s1-hook.js";
import price from "./scenes/s2-price.js";
import option from "./scenes/s3-option.js";
import share from "./scenes/s4-share.js";
import compare from "./scenes/s5-compare.js";
import door from "./scenes/s6-door.js";
import gap from "./scenes/s7-gap.js";
import home from "./scenes/s8-home.js";
import cta from "./scenes/s9-cta.js";

export const FPS = 30;
const TRANSITION = 0.36; // each scene wipes up over the end of the one before it
const stage = document.getElementById("stage");

// Build every scene once, then only restyle per frame so rendering is exactly repeatable.
const built = [hook, price, option, share, compare, door, gap, home, cta].map((make, i) => {
  const layer = document.createElement("div");
  layer.className = "layer";
  layer.style.zIndex = i + 1;
  stage.append(layer);
  const scene = make(layer);
  layer.style.background = scene.bg;
  return { layer, ...scene };
});
let at = 0;
for (const s of built) { s.start = at; at += s.dur; }
export const TOTAL = at;

window.__total = TOTAL;
window.__fps = FPS;
window.renderAt = (t) => {
  t = clamp(t, 0, TOTAL - 1e-6);
  built.forEach((s, i) => {
    const local = t - s.start;
    const entering = i > 0 && local >= 0 && local < TRANSITION;
    const visible = local >= 0 && t < s.start + s.dur + (i < built.length - 1 ? TRANSITION : 0) && (local >= 0);
    s.layer.style.display = visible ? "block" : "none";
    if (!visible) return;
    s.layer.style.clipPath = entering ? `inset(${(1 - ease.inOut(seg(local, 0, TRANSITION))) * 100}% 0 0 0)` : "none";
    s.update(Math.min(local, s.dur));
  });
  // a scene below keeps its last frame while the next one wipes over it
  return true;
};
window.renderAt(0);
document.fonts.ready.then(() => { window.__ready = true; });
