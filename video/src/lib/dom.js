/** Tiny DOM helpers. Scenes build their elements once, then only restyle them per frame. */
export function h(tag, props = {}, ...kids) {
  const ns = ["svg", "path", "circle", "rect", "line", "g", "ellipse", "polyline", "text"].includes(tag) ? "http://www.w3.org/2000/svg" : null;
  const el = ns ? document.createElementNS(ns, tag) : document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === "style") Object.assign(el.style, v);
    else if (k === "class") el.setAttribute("class", v);
    else if (k === "html") el.innerHTML = v;
    else el.setAttribute(k, v);
  }
  for (const kid of kids.flat()) if (kid != null) el.append(kid.nodeType ? kid : document.createTextNode(kid));
  return el;
}
/** Place an element absolutely. */
export const box = (el, x, y, w, hgt) => { Object.assign(el.style, { position: "absolute", left: x + "px", top: y + "px" }); if (w != null) el.style.width = w + "px"; if (hgt != null) el.style.height = hgt + "px"; return el; };
/** Opacity, translate, scale and rotate in one call. */
export const put = (el, { o = 1, x = 0, y = 0, s = 1, r = 0 } = {}) => { el.style.opacity = o; el.style.transform = `translate(${x}px, ${y}px) scale(${s}) rotate(${r}deg)`; };

const ICONS = {
  plane: "M10.5 13.5 3 11l1-2 8 .5 5-5c1-1 3-1 3 .5s-1 2.5-2 3.5l-4 4 .5 8-2 1-2.5-7.5L7 17l.5 3-1.5 1-2-4-3-1.5 1-1.5 3 .5z",
  hospital: "M4 21V5h16v16M2 21h20M12 8v6M9 11h6M10 21v-4h4v4",
  bed: "M3 18V6M3 14h18v4M3 11h18v3M7 11V9h5v2",
  home: "M4 11l8-7 8 7M6 10v10h12V10M10 20v-6h4v6",
  check: "M5 12.5l4.5 4.5L19 7",
  report: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
  chat: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
  car: "M3 15V11l2-5h14l2 5v4M3 15h18M7 15v3M17 15v3M6 11h12",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5",
  video: "M3 7h11v10H3zM14 11l6-3v8l-6-3",
};
/** The logo mark on an off-white tile: its navy and teal lines vanish on a navy background without one. */
export const logoTile = (size) => h("div", { style: { width: size + "px", height: size + "px", borderRadius: size * 0.26 + "px", background: "#fffdf6", display: "grid", placeItems: "center", flex: "none" } },
  h("img", { src: "/assets/logo-curavia-mark.png", style: { height: size * 0.66 + "px" } }));
export const icon = (name, size = 56, color = "currentColor", stroke = 1.9) =>
  h("svg", { viewBox: "0 0 24 24", width: size, height: size, fill: "none", stroke: color, "stroke-width": stroke, "stroke-linecap": "round", "stroke-linejoin": "round" }, h("path", { d: ICONS[name] }));
