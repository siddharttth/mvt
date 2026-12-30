import { episode } from "./_kit.js";

// Day 22: How to read a hospital quote
export default episode({
  "id": "d22",
  "day": 22,
  "slug": "read-the-quote",
  "audience": "africa",
  "title": "How to read a hospital quote",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "invoice"
      },
      "lines": [
        "How to read a",
        "*hospital quote*."
      ],
      "dur": 3.2,
      "bg": "lime"
    },
    {
      "t": "list",
      "title": "What a good quote *lists*",
      "items": [
        "Surgeon, theatre and implant",
        "Room nights and intensive care",
        "Medicines and physiotherapy",
        "What's *excluded*"
      ],
      "mode": "check",
      "bg": "lime",
      "step": 0.7,
      "art": {
        "type": "invoice"
      }
    },
    {
      "t": "cards",
      "title": "Compare *side by side*",
      "cards": [
        {
          "name": "Hospital A",
          "note": "Opinion + itemised quote",
          "lo": 5800,
          "hi": 6800
        },
        {
          "name": "Hospital B",
          "note": "Opinion + itemised quote",
          "lo": 4600,
          "hi": 5400
        },
        {
          "name": "Hospital C",
          "note": "Opinion + itemised quote",
          "lo": 5000,
          "hi": 6200
        }
      ],
      "cap": "Ask for it in *writing*.",
      "foot": "Example quotes for illustration only.",
      "dur": 4.4,
      "bg": "navy"
    },
    {
      "t": "poll",
      "q": "Do you read every line of a quote?",
      "a": "Always",
      "b": "Sometimes",
      "dur": 2.8,
      "bg": "navy"
    }
  ],
  "next": "10 hospitals, 5 cities",
  "cover": {
    "line": "How to read a *hospital quote*",
    "sub": "What's in. What's not."
  },
  "caption": "How to read a hospital quote: it should list the surgeon, theatre and implant, room nights and intensive care, medicines and physiotherapy, and what's excluded. Ask for it in writing, itemised.\n\nThe prices in this video are examples. Day 22 of 30.",
  "hashtags": "#hospitalquote #healthcarecosts #medicaltravel #africa #curavia30",
  "sources": [
    "Quote contents: Curavia cost guide",
    "Hospital A, B and C prices: illustrative examples, labelled on screen"
  ],
  "share": "someone comparing hospital quotes",
  "hook": "quote"
});
