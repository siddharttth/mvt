// Episode builder: adds the series furniture (audience tag, music, call to action) so each day only lists its content.
const ROOTS = [0, 2, 4, 5, 7, 9, 10, 3];
const WEST = [
  [{ d: 0, q: "maj7" }, { d: 7, q: "maj" }, { d: 9, q: "min7" }, { d: 5, q: "maj7" }],
  [{ d: 9, q: "min7" }, { d: 5, q: "maj7" }, { d: 0, q: "maj" }, { d: 7, q: "dom" }],
  [{ d: 0, q: "add9" }, { d: 9, q: "min7" }, { d: 5, q: "maj7" }, { d: 7, q: "sus" }],
];
const AFRO = [
  [{ d: 9, q: "min9" }, { d: 5, q: "maj7" }, { d: 0, q: "maj7" }, { d: 7, q: "dom" }],
  [{ d: 0, q: "maj7" }, { d: 4, q: "min7" }, { d: 5, q: "maj7" }, { d: 7, q: "dom" }],
  [{ d: 2, q: "min9" }, { d: 7, q: "dom" }, { d: 0, q: "maj7" }, { d: 9, q: "min7" }],
];
const DISC = "Curavia arranges and coordinates your stay; treatment is given by the hospital. General information, not medical advice.";
export const TAGS = { west: "For the US · Canada · UK", africa: "For Kenya · Ghana · Tanzania · Uganda · South Africa" };

export function episode(o) {
  const { day, audience } = o;
  const afro = audience === "africa";
  const music = o.music ?? {
    style: afro ? "afro" : "west",
    bpm: afro ? 108 + ((day * 2) % 10) : 102 + ((day * 3) % 14),
    root: ROOTS[(day * 3) % ROOTS.length],
    prog: (afro ? AFRO : WEST)[day % 3],
    swing: afro ? 0.08 : 0,
    seed: day * 7919 + 13,
  };
  const { cta = {}, next, scenes } = o;
  return {
    id: o.id, day, audience, slug: o.slug, title: o.title, audienceTag: o.audienceTag ?? TAGS[audience] ?? "",
    scenes: [...scenes, { t: "cta", next, share: o.share, ...cta }],
    share: o.share, music, cover: o.cover,
    caption: o.day ? `${o.caption}\n\nSend this to ${o.share}. Save this for later.\n\nWhat should we cover next? Tell us below.\n\n${DISC}` : `${o.caption}\n\n${DISC}`, hashtags: o.hashtags, sources: o.sources ?? [],
  };
}
