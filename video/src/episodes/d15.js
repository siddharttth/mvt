import { episode } from "./_kit.js";

// Day 15: Knee replacement: what moves the price
export default episode({
  "id": "d15",
  "day": 15,
  "slug": "knee-5-things",
  "audience": "west",
  "title": "Knee replacement: what moves the price",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "treatment",
        "kind": "knee"
      },
      "lines": [
        "Knee replacement:",
        "*what moves*",
        "*the price?*"
      ],
      "dur": 3.2,
      "bg": "navy"
    },
    {
      "t": "list",
      "title": "What moves the *price*",
      "items": [
        "Total or partial replacement",
        "One knee or both",
        "Implant brand and material",
        "Robotic or conventional technique",
        "Room type, and conditions like diabetes"
      ],
      "mode": "number",
      "bg": "lime",
      "step": 0.72,
      "art": {
        "type": "treatment",
        "kind": "knee"
      }
    },
    {
      "t": "statement",
      "lines": [
        "Your quote lists",
        "what's *included*.",
        "And what *isn't*."
      ],
      "dur": 3.0,
      "bg": "navy",
      "art": {
        "type": "invoice"
      }
    },
    {
      "t": "poll",
      "q": "What would you ask first?",
      "a": "What's included?",
      "b": "Who operates?",
      "dur": 2.8,
      "bg": "lime"
    }
  ],
  "next": "Heart patients: send these 4 reports",
  "cover": {
    "line": "Knee replacement: *5 things* that move the price",
    "sub": "Save this."
  },
  "caption": "What changes the price of a knee replacement: total or partial, one knee or both, the implant, robotic or conventional, and the room type plus conditions like diabetes.\n\nAlways ask what's included and what isn't. Day 15 of 30.",
  "hashtags": "#kneereplacement #healthcarecosts #ortho #surgery #curavia30",
  "sources": [
    "Price factors: Curavia knee replacement guide"
  ],
  "share": "someone with a bad knee",
  "hook": "treatment art"
});
