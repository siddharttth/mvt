import { episode } from "./_kit.js";

// The launch video (day 0). Same story as the first cut, rebuilt on the shared templates so it also renders 16:9.
export default episode({
  id: "intro", day: 0, audience: "all", slug: "intro", audienceTag: "", title: "Curavia is here",
  cover: { line: "Where care *crosses* borders", sub: "30 days. 30 things. Starting tomorrow." },
  scenes: [
    { t: "hero", tag: "POV: you've been waiting", art: { type: "treatment", kind: "knee" }, artW: 640, counter: { to: 54, label: "weeks" }, lines: ["for a knee operation."], foot: "Canada, orthopaedic surgery: median wait from GP referral to treatment, 53.6 weeks. Fraser Institute, Waiting Your Turn 2026.", dur: 3.6 },
    { t: "numberHook", tag: "OR", lead: "Or a bill like", prefix: "$", to: 30000, suffix: "+", sub: "to replace one knee in the *US*.", foot: "Self-pay, indicative range $30,000 to $50,000, procedure only. From public price guides.", bg: "lime", dur: 2.8, count: 1.1 },
    { t: "route", title: "There's a *third* option.", origins: ["New York", "Toronto", "London"], dur: 3.4 },
    { t: "chat", n: 1, title: "Tell us your case.", pillText: "Free. About 5 minutes.", bubbles: [{ from: "team", text: "Hi, I'm from the Curavia team. What's going on?" }, { from: "you", text: "Right knee. Six years of pain." }, { from: "you", file: "Knee MRI.pdf" }, { from: "team", text: "Got it. A coordinator reads your case within a day." }], dur: 4.2 },
    { t: "cards", n: 2, title: "2 to 3 hospitals reply in *48 to 72 hours*.", cards: [{ name: "Hospital A", note: "Opinion + itemised quote", lo: 5800, hi: 6800 }, { name: "Hospital B", note: "Opinion + itemised quote", lo: 4600, hi: 5400 }, { name: "Hospital C", note: "Opinion + itemised quote", lo: 5000, hi: 6200 }], cap: "Side by side. *Nothing hidden.*", foot: "Example quotes for illustration. Your hospital quotes give the real figures.", dur: 4.2 },
    { t: "list", mode: "timeline", badge: 3, title: "One coordinator. *Door to door.*", items: [{ t: "We meet you at the airport", ic: "plane" }, { t: "A hotel minutes from the hospital", ic: "bed" }, { t: "Someone is always with you", ic: "shield" }, { t: "Heal, with a plan", ic: "hospital" }, { t: "Fly home with your records", ic: "home" }], dur: 4.2 },
    { t: "bars", title: "The price gap, *honestly.*", groups: [{ title: "Knee replacement", rows: [{ label: "United States", lo: 30000, hi: 50000, c: "a" }, { label: "India", lo: 5000, hi: 10000, c: "b" }] }, { title: "Heart bypass", rows: [{ label: "United Kingdom", lo: 25000, hi: 40000, c: "a" }, { label: "India", lo: 6000, hi: 12000, c: "b" }] }], max: 50000, foot: "Indicative ranges from public price guides, procedure only, before flights and hotel. Your hospital quotes give the real figures.", dur: 4.0 },
    { t: "versus", title: "Home again. *Not on your own.*", left: { h: "Usually", items: ["Records on a USB stick", "Nobody to call"] }, right: { h: "With Curavia", items: ["Video check-ups with your Indian surgeon", "Records shared with your own doctor"] }, dur: 4.0 },
  ],
  caption: "Curavia is here. 54 weeks is the median wait for orthopaedic surgery in Canada. A five-figure bill is the alternative in the US. There's a third option.\n\nShare your case (free). 2 to 3 hospitals in India reply with a doctor's opinion and an itemised quote in 48 to 72 hours, and one coordinator looks after you from the airport to the flight home.\n\nWhere care crosses borders. Link in bio.\n\nStarting tomorrow: 30 days, 30 things about Curavia. Follow so you don't miss Day 1.",
  hashtags: "#medicaltourism #healthcare #curavia #kneereplacement #waitinglist",
  sources: ["54 weeks (53.6): Fraser Institute, Waiting Your Turn 2026, orthopaedic surgery, GP referral to treatment (specialists report)", "$30,000 to $50,000 US knee replacement, $5,000 to $10,000 India, UK heart bypass $25,000 to $40,000 vs India $6,000 to $12,000: public price guides, indicative, procedure only (team to confirm with hospital quotes)", "Hospital A, B, C prices: illustrative examples, labelled on screen", "48 to 72 hours, one coordinator, free to share: Curavia (team to confirm)"],
  next: "The 7.4 million queue",
  cta: { line: "Share your case. It's free.", dur: 3.8 },
});
