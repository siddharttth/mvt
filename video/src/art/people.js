// Flat, faceless people in brand colours. Feet sit at (0,0); about 230 units tall at scale 1.
import { h } from "../lib/dom.js";
export const SKIN = ["#f0c8a0", "#d4a073", "#a56f48", "#6e4529"];
const HAIR = ["#2a1d14", "#1a1410", "#3b2a1e", "#0f0c0a"];

export function person({ skin = 0, coat = "#123458", pants = "#1b3d62", hair, bag = false, sign = null } = {}) {
  const g = h("g"), hc = hair ?? HAIR[skin % 4];
  const legL = h("rect", { x: -23, y: -84, width: 21, height: 86, rx: 9, fill: pants });
  const legR = h("rect", { x: 2, y: -84, width: 21, height: 86, rx: 9, fill: pants });
  const shoeL = h("ellipse", { cx: -13, cy: 2, rx: 16, ry: 6, fill: "#0e2a49" }), shoeR = h("ellipse", { cx: 13, cy: 2, rx: 16, ry: 6, fill: "#0e2a49" });
  const torso = h("rect", { x: -32, y: -176, width: 64, height: 104, rx: 24, fill: coat });
  const armL = h("line", { x1: -30, y1: -156, x2: -38, y2: -98, stroke: coat, "stroke-width": 17, "stroke-linecap": "round" });
  const armR = h("line", { x1: 30, y1: -156, x2: 38, y2: -98, stroke: coat, "stroke-width": 17, "stroke-linecap": "round" });
  const handR = h("circle", { cx: 38, cy: -98, r: 9, fill: SKIN[skin] });
  const neck = h("rect", { x: -9, y: -190, width: 18, height: 20, rx: 6, fill: SKIN[skin] });
  const head = h("circle", { cx: 0, cy: -208, r: 28, fill: SKIN[skin] });
  const cap = h("path", { d: "M-28 -211 a28 28 0 0 1 56 0 q-28 -12 -56 0 z", fill: hc });
  g.append(legL, legR, shoeL, shoeR, armL, torso, neck, head, cap, armR, handR);
  let suit = null;
  if (bag) { suit = h("g"); suit.append(h("rect", { x: 0, y: -62, width: 56, height: 46, rx: 8, fill: "#4E8D9C" }), h("rect", { x: 14, y: -74, width: 28, height: 14, rx: 6, fill: "none", stroke: "#0e2a49", "stroke-width": 5 })); g.append(suit); }
  let board = null;
  if (sign) {
    board = h("g");
    board.append(h("line", { x1: 0, y1: -40, x2: 0, y2: -250, stroke: "#8a6b4a", "stroke-width": 8, "stroke-linecap": "round" }), h("rect", { x: -88, y: -330, width: 176, height: 84, rx: 12, fill: "#fffdf6", stroke: "#123458", "stroke-width": 5 }), h("text", { x: 0, y: -276, "text-anchor": "middle", "font-family": "Jakarta", "font-weight": 800, "font-size": 40, fill: "#123458" }, sign));
    g.append(board);
  }
  /** x, y: where the feet are. s: scale. flip: -1 faces left. walk: gait phase. reach 0..1: right arm stretched out (for a handshake). wave: 0..1 raises the right hand. */
  const pose = ({ x = 0, y = 0, s = 1, flip = 1, walk = 0, reach = 0, wave = 0, bob = 0 } = {}) => {
    g.setAttribute("transform", `translate(${x},${y + bob}) scale(${s * flip},${s})`);
    const a = Math.sin(walk) * 20;
    legL.setAttribute("transform", `rotate(${a} -12 -84)`); legR.setAttribute("transform", `rotate(${-a} 12 -84)`);
    shoeL.setAttribute("transform", `translate(${Math.sin(walk) * 9},0)`); shoeR.setAttribute("transform", `translate(${-Math.sin(walk) * 9},0)`);
    const ex = 38 + reach * 62, ey = -98 - reach * 30 - wave * 70;
    armR.setAttribute("x2", ex); armR.setAttribute("y2", ey); handR.setAttribute("cx", ex); handR.setAttribute("cy", ey);
    const sw = Math.sin(walk) * 10; armL.setAttribute("x2", -38 + sw); armL.setAttribute("y2", -98);
    if (suit) suit.setAttribute("transform", `translate(${34 + (reach ? 14 : 0)},${-wave * 0})`);
  };
  pose();
  return { g, pose };
}
/** Path length, measured on first use (an element has no length until it is on the page). */
export const lengthOf = (el) => (el.__len ??= el.getTotalLength());
export const svgRoot = (vw, vh, w) => h("svg", { viewBox: `0 0 ${vw} ${vh}`, width: w, height: (w * vh) / vw, style: { display: "block", overflow: "visible" } });
