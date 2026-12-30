import { h, box, put, icon } from "../lib/dom.js";
import { ease, seg, lerp } from "../lib/ease.js";

// Feature 1: share your case, free. A chat that fills itself in.
export default function build(root) {
  const badge = h("div", { class: "serif", style: { width: "110px", height: "110px", borderRadius: "55px", background: "#35858E", color: "#fff", fontSize: "76px", display: "grid", placeItems: "center" } }, "1");
  box(badge, 90, 260);
  const head = h("div", { class: "serif", style: { fontSize: "118px", lineHeight: 1.02 } }, "Tell us your case.");
  box(head, 90, 400, 900);
  const sub = h("div", { class: "pill", style: { background: "#123458", color: "#E6EEC9", padding: "18px 38px", fontSize: "40px" } }, "Free. About 5 minutes.");
  box(sub, 90, 640);

  const phone = h("div", { class: "card", style: { boxShadow: "0 40px 90px rgba(18,52,88,.22)" } });
  box(phone, 150, 780, 780, 800);
  const top = h("div", { style: { display: "flex", alignItems: "center", gap: "20px", padding: "34px 40px", borderBottom: "2px solid #e3e7d3" } },
    h("img", { src: "/assets/logo-curavia-mark.png", style: { height: "58px" } }),
    h("div", { style: { fontWeight: 800, fontSize: "36px" } }, "Curavia team"),
    h("div", { style: { marginLeft: "auto", display: "flex", alignItems: "center", gap: "10px", fontWeight: 700, fontSize: "26px", color: "#35858E" } }, h("span", { style: { width: "16px", height: "16px", borderRadius: "8px", background: "#35858E" } }), "online"));
  phone.append(top);

  const bubble = (text, side, y, extra = {}) => {
    const el = h("div", { style: { position: "absolute", top: y + "px", [side]: "40px", maxWidth: "560px", padding: "26px 34px", borderRadius: "34px", fontSize: "38px", lineHeight: 1.25, fontWeight: 600, background: side === "left" ? "#d5e7e3" : "#35858E", color: side === "left" ? "#123458" : "#fff", ...extra } }, text);
    phone.append(el); return el;
  };
  const b1 = bubble("Hi, I'm from the Curavia team. What's going on?", "left", 150);
  const b2 = bubble("Right knee. Six years of pain.", "right", 350);
  const b3 = bubble(h("span", { style: { display: "inline-flex", alignItems: "center", gap: "16px" } }, icon("report", 50, "#fff"), "Knee MRI.pdf", h("span", { style: { display: "inline-grid", placeItems: "center", width: "46px", height: "46px", borderRadius: "23px", background: "#E6EEC9", color: "#123458" } }, icon("check", 30, "#123458", 3))), "right", 490);
  const b4 = bubble("Got it. A coordinator reads your case within a day.", "left", 630);
  const typing = h("div", { style: { position: "absolute", left: "40px", top: "0px", padding: "26px 36px", borderRadius: "34px", background: "#d5e7e3", display: "flex", gap: "12px" } }, [0, 1, 2].map(() => h("span", { style: { width: "18px", height: "18px", borderRadius: "9px", background: "#4E8D9C" } })));
  phone.append(typing);
  root.append(badge, head, sub, phone);
  const pop = (el, t, at) => { const k = ease.back(seg(t, at, .4)); put(el, { o: ease.out(seg(t, at, .2)), y: (1 - k) * 36, s: lerp(.9, 1, k) }); };
  return {
    dur: 3.8, bg: "#E6EEC9",
    update(t) {
      put(badge, { o: ease.out(seg(t, .02, .3)), s: lerp(.4, 1, ease.back(seg(t, .02, .45))) });
      put(head, { o: ease.out(seg(t, .08, .35)), y: (1 - ease.out(seg(t, .08, .35))) * 40 });
      put(sub, { o: ease.out(seg(t, .3, .3)), y: (1 - ease.out(seg(t, .3, .3))) * 30 });
      put(phone, { o: ease.out(seg(t, .2, .3)), y: (1 - ease.out(seg(t, .2, .5))) * 120 });
      pop(b1, t, .8); pop(b2, t, 1.5); pop(b3, t, 2.1); pop(b4, t, 2.9);
      // typing dots show briefly before the two replies from the team
      const typ = (t > .5 && t < .85) ? 1 : (t > 2.5 && t < 2.9 ? 1 : 0);
      typing.style.top = (t > 2.4 ? 630 : 150) + "px";
      put(typing, { o: typ });
      [...typing.children].forEach((d, i) => { d.style.transform = `translateY(${Math.sin(t * 12 + i) * -6}px)`; });
    },
  };
}
