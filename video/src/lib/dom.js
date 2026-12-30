/** Tiny DOM helpers. Scenes build their elements once, then only restyle them per frame. */
export function h(tag, props = {}, ...kids) {
  const ns = ["svg", "path", "circle", "rect", "line", "g", "ellipse", "polyline", "polygon", "text", "defs", "clipPath", "linearGradient", "stop", "tspan", "image"].includes(tag) ? "http://www.w3.org/2000/svg" : null;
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

export const ICONS = {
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
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7v5l3 3",
  wallet: "M4 7h15v13H4zM4 7l11-3v3M15 13h4",
  alert: "M12 4 2.5 20h19zM12 10v4M12 17h.01",
  users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M2 20c0-4 3-6 7-6s7 2 7 6M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14c3 .5 4 3 4 6",
  pin: "M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",
  heart: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z",
  x: "M6 6l12 12M18 6L6 18",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  lock: "M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",
  phone: "M8 3h8v18H8zM11 18h2",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  dollar: "M12 3v18M16 7.5c-1-1.5-8-2-8 1.5 0 4 8 1.5 8 5.5 0 3.5-7 3-8 1",
  doc: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
};
/** The logo mark on an off-white tile: its navy and teal lines vanish on a navy background without one. */
export const logoTile = (size) => h("div", { style: { width: size + "px", height: size + "px", borderRadius: size * 0.26 + "px", background: "#fffdf6", display: "grid", placeItems: "center", flex: "none" } },
  h("img", { src: "/assets/logo-curavia-mark.png", style: { height: size * 0.66 + "px" } }));
export const icon = (name, size = 56, color = "currentColor", stroke = 1.9) =>
  h("svg", { viewBox: "0 0 24 24", width: size, height: size, fill: "none", stroke: color, "stroke-width": stroke, "stroke-linecap": "round", "stroke-linejoin": "round" }, h("path", { d: ICONS[name] }));
