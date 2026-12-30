import { h, box, put } from "../lib/dom.js";
import { ease, seg, lerp } from "../lib/ease.js";

// Or a bill like $30,000+
export default function build(root) {
  const a = h("div", { class: "serif", style: { fontSize: "110px" } }, "Or a bill like");
  box(a, 90, 600, 900);
  const num = h("div", { class: "serif", style: { fontSize: "262px", lineHeight: 1, whiteSpace: "nowrap" } }, "$0");
  box(num, 90, 790, 920);
  const bar = h("div", { style: { background: "#35858E", height: "22px", borderRadius: "11px", transformOrigin: "left" } });
  box(bar, 90, 1110, 900);
  const sub = h("div", { class: "serif", style: { fontSize: "78px", lineHeight: 1.08 } }, "to replace one knee in the ", h("em", {}, "US"), ".");
  box(sub, 90, 1210, 900);
  const foot = h("div", { class: "foot" }, "Self-pay, indicative range $30,000 to $50,000, procedure only. From public price guides.");
  box(foot, 90, 1480, 860);
  root.append(a, num, bar, sub, foot);
  return {
    dur: 2.6, bg: "#E6EEC9",
    update(t) {
      put(a, { o: ease.out(seg(t, 0.05, .3)), y: (1 - ease.out(seg(t, .05, .3))) * 40 });
      const k = ease.expo(seg(t, .2, .9));
      num.textContent = "$" + Math.round(lerp(0, 30000, k)).toLocaleString("en-US") + (k > .98 ? "+" : "");
      const pop = seg(t, 1.1, .3); put(num, { s: 1 + Math.sin(pop * Math.PI) * .05 });
      bar.style.transform = `scaleX(${ease.out(seg(t, 1.0, .5))})`;
      put(sub, { o: ease.out(seg(t, 1.3, .35)), y: (1 - ease.out(seg(t, 1.3, .35))) * 36 });
      put(foot, { o: ease.out(seg(t, 1.8, .4)) * .8 });
    },
  };
}
