import { episode } from "./_kit.js";

// Day 17: Hip replacement: how long do you stay?
export default episode({
  "id": "d17",
  "day": 17,
  "slug": "hip-how-long",
  "audience": "west",
  "title": "Hip replacement: how long do you stay?",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "treatment",
        "kind": "hip"
      },
      "lines": [
        "Hip replacement:",
        "*how long*",
        "do you stay?"
      ],
      "dur": 3.2,
      "bg": "navy"
    },
    {
      "t": "list",
      "title": "A typical *stay*",
      "items": [
        {
          "t": "Tests on arrival",
          "ic": "report"
        },
        {
          "t": "Surgery within a day or two",
          "ic": "hospital"
        },
        {
          "t": "A few nights in hospital",
          "ic": "bed"
        },
        {
          "t": "Physio from a hotel nearby",
          "ic": "pin"
        },
        {
          "t": "Your surgeon says you're fit to fly",
          "ic": "plane"
        }
      ],
      "mode": "timeline",
      "bg": "lime",
      "step": 0.62,
      "foot": "Typical pattern, from Curavia's hip replacement guide.",
      "art": {
        "type": "treatment",
        "kind": "hip"
      }
    },
    {
      "t": "statement",
      "lines": [
        "Plan for about",
        "*2 to 3 weeks*",
        "in India."
      ],
      "dur": 3.0,
      "bg": "navy",
      "foot": "Typical. Your surgeon sets your dates.",
      "art": {
        "type": "calendar",
        "days": 14,
        "total": 21,
        "label": "About 2 to 3 weeks",
        "flyAfter": false
      }
    },
    {
      "t": "poll",
      "q": "How long could you stay away?",
      "a": "2 weeks",
      "b": "3 weeks or more",
      "dur": 2.8,
      "bg": "lime"
    }
  ],
  "next": "Back pain: 3 signs that can't wait",
  "cover": {
    "line": "Hip replacement in India: *how long?*",
    "sub": "A typical stay, step by step."
  },
  "caption": "Hip replacement in India: tests on arrival, surgery within a day or two, a few nights in hospital, physio from a hotel nearby, and your surgeon clears you to fly. Plan for about 2 to 3 weeks.\n\nDay 17 of 30.",
  "hashtags": "#hipreplacement #recovery #medicaltravel #ortho #curavia30",
  "sources": [
    "2 to 3 weeks, typical stay: Curavia hip replacement guide"
  ],
  "share": "someone waiting for a hip replacement",
  "hook": "treatment art"
});
