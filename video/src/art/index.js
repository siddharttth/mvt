import { queue, peopleGrid, meet, family, visa } from "./scenes.js";
import { clock, calendar } from "./instruments.js";
import { flatMap, globe, ID, CITY } from "./geo.js";
import { treatment } from "./treatment.js";
import { hospital, reports, shield, tag, videocall, invoice, profiles, airlines, phone, journey } from "./objects.js";
export { ID, CITY };

const REGISTRY = { queue, peopleGrid, meet, family, visa, clock, calendar, flatMap, globe, treatment, hospital, reports, shield, tag, videocall, invoice, profiles, airlines, phone, journey };
/** spec: { type, ...options }. Returns { el, update(t) }. */
export function makeArt(spec, { dark = true, width = 900 } = {}) {
  const f = REGISTRY[spec.type];
  if (!f) throw new Error(`unknown art type "${spec.type}"`);
  const { type, ...rest } = spec;
  // string ids and city names are resolved here so episodes can say { kenya: "#35858E" } and { at: "nairobi" }
  const opts = { dark, w: width, ...rest };
  if (opts.highlight) opts.highlight = Object.fromEntries(Object.entries(opts.highlight).map(([k, v]) => [ID[k] ?? k, v]));
  if (opts.pins) opts.pins = opts.pins.map((p) => ({ ...p, at: typeof p.at === "string" ? CITY[p.at] : p.at }));
  if (opts.arcs) opts.arcs = opts.arcs.map(([a, b]) => [typeof a === "string" ? CITY[a] : a, typeof b === "string" ? CITY[b] : b]);
  for (const k of ["from", "to", "center"]) if (typeof opts[k] === "string") opts[k] = CITY[opts[k]];
  return f(opts);
}
