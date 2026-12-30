// Writes caption.md into every day folder: caption, hashtags, alt text, sources, and what to double-check.
import { writeFileSync, readdirSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ids = ["intro", ...readdirSync(path.join(ROOT, "src/episodes")).filter((f) => /^d\d\d\.js$/.test(f)).map((f) => f.slice(0, -3)).sort()];
const alt = (e) => {
  const part = e.scenes.filter((s) => s.t !== "cta").map((s) => ({ numberHook: `a counter climbing to ${s.prefix ?? ""}${s.to}${s.suffix ?? ""}`, statement: `the words "${(s.lines ?? []).join(" ").replace(/\*/g, "")}"`, bars: "price ranges drawn as bars", list: `a list titled "${String(s.title).replace(/\*/g, "")}"`, chat: "a phone chat with the Curavia team", cards: "three hospital quotes side by side", route: "cities connecting to India on a globe", mythFact: `a myth card flipping to a fact: "${String(s.myth).replace(/\*/g, "")}"`, stats: "counting statistics", versus: "two columns compared" }[s.t])).filter(Boolean);
  return `An animated vertical video with music. It shows ${part.join("; ")}, then the Curavia logo with "Share your case. It's free."`;
};
for (const id of ids) {
  const e = (await import(`../src/episodes/${id}.js`)).default;
  const dir = id === "intro" ? path.join(ROOT, "intro") : path.join(ROOT, "month", `day-${id.slice(1)}-${e.slug}`);
  mkdirSync(dir, { recursive: true });
  const who = e.audience === "africa" ? "Africa (Kenya, Ghana, Tanzania, Uganda, South Africa)" : e.audience === "west" ? "US, Canada, UK" : "Everyone";
  writeFileSync(path.join(dir, "caption.md"), `# ${e.day ? `Day ${e.day}` : "Launch"}: ${e.title}\n\n**Audience:** ${who}  \n**Files:** reel-9x16.mp4, cover-9x16.png\n\n## Caption (paste as is)\n\n${e.caption}\n\n${e.hashtags}\n\n## Alt text\n\n${alt(e)}\n\n## Sources and checks (before you post)\n\n${(e.sources ?? []).map((s) => `- ${s}`).join("\n")}\n\n## First comment (pin it)\n\nWhich topic should we cover next? One word is enough.\n`);
}
console.log("captions written for", ids.length, "episodes");
