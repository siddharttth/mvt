import { h, logoTile, scaffold, serif, pill, C } from "../kit.js";

/** The Instagram cover. West episodes are navy, African episodes are lime, so the profile grid alternates like a chessboard. */
export default function cover(ctx, root, s) {
  const { line, sub, day, audience } = s;
  const bg = audience === "africa" ? "lime" : "navy";
  const L = scaffold(ctx, root, { bg, split: false });
  const { P } = L;
  L.frame.style.justifyContent = "center";
  L.frame.style.padding = ctx.land ? "110px 130px" : "300px 100px 330px"; // inside the 3:4 grid crop (y 240 to 1680)
  L.a.style.gap = ctx.land ? "30px" : "40px";
  const top = h("div", { style: { display: "flex", alignItems: "center", gap: "22px" } }, logoTile(ctx.land ? 90 : 110),
    h("div", { style: { fontWeight: 800, fontSize: (ctx.land ? 36 : 44) + "px", letterSpacing: ".1em", textTransform: "uppercase", color: P.dark ? C.mint : C.deep } }, "Curavia 30"));
  const dayEl = h("div", { style: serif(ctx.land ? 190 : 250, { color: P.dark ? C.teal : C.teal, lineHeight: 0.9, fontStyle: "italic" }) }, day ? `Day ${String(day).padStart(2, "0")}` : "Launch");
  const title = h("div", { style: serif(ctx.land ? 128 : 152, { lineHeight: 1.0 }) }, ...String(line).split("*").map((p, i) => (i % 2 ? h("em", { style: { color: P.em } }, p) : p)));
  const subEl = sub ? h("div", { style: { fontSize: (ctx.land ? 40 : 46) + "px", fontWeight: 700, color: P.muted, lineHeight: 1.25, maxWidth: "900px" } }, sub) : null;
  const tag = pill(audience === "africa" ? "For Kenya · Ghana · Tanzania · Uganda · South Africa" : audience === "west" ? "For the US · Canada · UK" : "Where care crosses borders", C.teal, "#fff", ctx.land ? 26 : 30);
  tag.style.letterSpacing = ".08em";
  L.a.append(top, dayEl, title, ...(subEl ? [subEl] : []), tag);
  return { dur: 1, bg: P.bg, cues: [], update() {} };
}
