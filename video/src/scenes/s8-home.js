import { h, box, put, icon } from "../lib/dom.js";
import { ease, seg, lerp } from "../lib/ease.js";

// Feature 4: after you fly home. A video check-up and records shared with your own doctor.
export default function build(root) {
  const badge = h("div", { class: "serif", style: { width: "110px", height: "110px", borderRadius: "55px", background: "#35858E", color: "#fff", fontSize: "76px", display: "grid", placeItems: "center" } }, "4");
  box(badge, 90, 250);
  const head = h("div", { class: "serif", style: { fontSize: "112px", lineHeight: 1.02 } }, "Home again. ", h("em", {}, "Not on your own."));
  box(head, 90, 390, 900);
  const tile = (initials, label, bg) => h("div", { style: { flex: 1, height: "420px", borderRadius: "34px", background: bg, display: "grid", placeItems: "center", position: "relative" } },
    h("div", { class: "serif", style: { fontSize: "150px", color: "#123458", opacity: .85 } }, initials),
    h("div", { style: { position: "absolute", left: "24px", bottom: "20px", background: "rgba(18,52,88,.85)", color: "#E6EEC9", padding: "8px 22px", borderRadius: "999px", fontSize: "28px", fontWeight: 700 } }, label));
  const live = h("div", { class: "pill", style: { background: "#35858E", color: "#fff", padding: "10px 26px", fontSize: "28px" } }, h("span", { style: { width: "14px", height: "14px", borderRadius: "7px", background: "#E6EEC9" } }), "Video check-up");
  const call = h("div", { class: "card", style: { padding: "40px", boxShadow: "0 40px 90px rgba(18,52,88,.2)" } },
    h("div", { style: { marginBottom: "24px" } }, live), h("div", { style: { display: "flex", gap: "24px" } }, tile("DR", "Your surgeon", "#d5e7e3"), tile("YOU", "At home", "#c9ddea")));
  box(call, 90, 700, 900);
  const chip = (txt) => h("div", { class: "card", style: { display: "flex", alignItems: "center", gap: "24px", padding: "30px 38px", fontSize: "40px", fontWeight: 700, color: "#123458" } },
    h("span", { style: { width: "64px", height: "64px", borderRadius: "32px", background: "#35858E", display: "grid", placeItems: "center", flex: "none" } }, icon("check", 38, "#fff", 3)), txt);
  const c1 = chip("Check-ups with your Indian surgeon"); box(c1, 90, 1340, 900);
  const c2 = chip("Records shared with your own doctor"); box(c2, 90, 1490, 900);
  root.append(badge, head, call, c1, c2);
  return {
    dur: 3.0, bg: "#E6EEC9",
    update(t) {
      put(badge, { o: ease.out(seg(t, .02, .3)), s: lerp(.4, 1, ease.back(seg(t, .02, .45))) });
      put(head, { o: ease.out(seg(t, .08, .35)), y: (1 - ease.out(seg(t, .08, .35))) * 40 });
      put(call, { o: ease.out(seg(t, .3, .35)), y: (1 - ease.out(seg(t, .3, .5))) * 90, s: lerp(.96, 1, ease.out(seg(t, .3, .6))) });
      live.style.opacity = .55 + .45 * (Math.sin(t * 7) * .5 + .5);
      [c1, c2].forEach((c, i) => { const at = 1.1 + i * .45; put(c, { o: ease.out(seg(t, at, .3)), x: (1 - ease.back(seg(t, at, .5))) * 300 }); });
    },
  };
}
