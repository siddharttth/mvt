import { h, box, put, logoTile } from "../lib/dom.js";
import { ease, seg, lerp } from "../lib/ease.js";

// Call to action, with the disclaimer a health service owes its viewers.
export default function build(root) {
  const logo = h("div", { style: { display: "flex", justifyContent: "center" } }, logoTile(260));
  box(logo, 0, 330, 1080);
  const word = h("div", { class: "serif on-navy", style: { fontSize: "230px", lineHeight: 1, textAlign: "center" } }, "Curavia");
  box(word, 0, 640, 1080);
  const tag = h("div", { class: "serif", style: { fontSize: "86px", color: "#8fc9c6", textAlign: "center", fontStyle: "italic" } }, "Where care crosses borders");
  box(tag, 0, 900, 1080);
  const btn = h("div", { class: "pill", style: { background: "#35858E", color: "#fff", fontSize: "56px", padding: "38px 78px", boxShadow: "0 0 0 0 rgba(143,201,198,.6)" } }, "Share your case. It's free.");
  box(btn, 0, 1130, 1080); btn.style.justifyContent = "center"; btn.style.width = "auto";
  const btnWrap = h("div", { style: { display: "flex", justifyContent: "center" } }, btn); box(btnWrap, 0, 1130, 1080);
  const handle = h("div", { style: { fontSize: "50px", fontWeight: 800, color: "#E6EEC9", textAlign: "center" } }, "@__curavia  ·  link in bio");
  box(handle, 0, 1330, 1080);
  const disc = h("div", { class: "foot on-navy", style: { textAlign: "center" } }, "Curavia arranges and coordinates your stay. Treatment is given by the hospital. Prices are indicative, procedure only.");
  box(disc, 100, 1470, 880);
  root.append(logo, word, tag, btnWrap, handle, disc);
  return {
    dur: 3.6, bg: "#123458",
    update(t) {
      put(logo, { o: ease.out(seg(t, .05, .3)), s: lerp(.6, 1, ease.back(seg(t, .05, .55))) });
      put(word, { o: ease.out(seg(t, .2, .35)), y: (1 - ease.out(seg(t, .2, .4))) * 50 });
      put(tag, { o: ease.out(seg(t, .5, .4)), y: (1 - ease.out(seg(t, .5, .4))) * 30 });
      const k = ease.back(seg(t, .9, .5));
      put(btnWrap, { o: ease.out(seg(t, .9, .25)), s: lerp(.8, 1, k) });
      const pulse = (Math.sin((t - 1.4) * 5) * .5 + .5) * (t > 1.4 ? 1 : 0);
      btn.style.boxShadow = `0 0 0 ${pulse * 26}px rgba(143,201,198,${.35 * (1 - pulse)})`;
      put(handle, { o: ease.out(seg(t, 1.3, .35)) });
      put(disc, { o: ease.out(seg(t, 1.7, .4)) * .8 });
    },
  };
}
