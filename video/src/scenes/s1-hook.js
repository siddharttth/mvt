import { h, box, put } from "../lib/dom.js";
import { ease, seg, lerp } from "../lib/ease.js";

// 0 to 3.2s. Hook inside the first second: a number that climbs while you watch.
export default function build(root) {
  const pov = h("div", { class: "pill tag", style: { background: "#35858E", color: "#fff", padding: "18px 40px", fontSize: "38px" } }, "POV");
  box(pov, 0, 290); pov.style.left = "90px";
  const l1 = h("div", { class: "serif on-navy", style: { fontSize: "112px", lineHeight: 1.02 } }, "You've been waiting");
  box(l1, 90, 450, 900);
  const num = h("div", { class: "serif on-navy", style: { fontSize: "620px", lineHeight: .9 } }, "0");
  box(num, 90, 610, 900);
  const wk = h("div", { class: "serif", style: { fontSize: "150px", color: "#8fc9c6", fontStyle: "italic" } }, "weeks");
  box(wk, 90, 1150, 900);
  const l2 = h("div", { class: "serif on-navy", style: { fontSize: "100px", lineHeight: 1.05 } }, "for a knee operation.");
  box(l2, 90, 1340, 900);
  const foot = h("div", { class: "foot on-navy", style: { opacity: 0 } }, "Canada, orthopaedic surgery: median wait from GP referral to treatment, 53.6 weeks. Fraser Institute, Waiting Your Turn 2026.");
  box(foot, 90, 1500, 880);
  root.append(pov, l1, num, wk, l2, foot);
  return {
    dur: 3.2, bg: "#123458",
    update(t) {
      put(pov, { o: 1, y: 0 });
      put(l1, { o: 1, y: (1 - ease.out(seg(t, 0, .35))) * 40 });
      const k = ease.out(seg(t, .15, 1.7));
      num.textContent = String(Math.round(lerp(0, 54, k)));
      const hit = seg(t, 1.85, .35);
      put(num, { s: 1 + Math.sin(hit * Math.PI) * 0.09, o: 1 });
      put(wk, { o: ease.out(seg(t, .5, .3)), y: (1 - ease.out(seg(t, .5, .3))) * 30 });
      put(l2, { o: ease.out(seg(t, 1.2, .4)), y: (1 - ease.out(seg(t, 1.2, .4))) * 40 });
      put(foot, { o: ease.out(seg(t, 2.0, .4)) * .8 });
    },
  };
}
