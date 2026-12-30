import { episode } from "./_kit.js";

// Day 14: Kenya: 9,357
export default episode({
  "id": "d14",
  "day": 14,
  "slug": "kenya-9357",
  "audience": "africa",
  "title": "Kenya: 9,357",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "flatMap",
        "center": [
          40,
          -4
        ],
        "scale": 780,
        "highlight": {
          "kenya": "#35858E",
          "india": "#35858E"
        },
        "pins": [
          {
            "name": "Nairobi",
            "at": "nairobi",
            "side": "l"
          },
          {
            "name": "Mumbai",
            "at": "mumbai",
            "side": "r"
          }
        ],
        "arcs": [
          [
            "nairobi",
            "mumbai"
          ]
        ]
      },
      "lines": [
        "medical-purpose arrivals",
        "from Kenya, 2025."
      ],
      "dur": 3.8,
      "bg": "navy",
      "counter": {
        "to": 9357,
        "label": "to India"
      },
      "foot": "India Ministry of Tourism data via Business Today / ThePrint: Kenya among India's top 10 medical-visitor countries."
    },
    {
      "t": "statement",
      "lines": [
        "You're *not* the first.",
        "You don't have to",
        "figure it out *alone*."
      ],
      "dur": 3.0,
      "bg": "lime"
    },
    {
      "t": "chat",
      "title": "Start with a *message*.",
      "bubbles": [
        {
          "from": "you",
          "text": "I'm in Nairobi. Where do I start?"
        },
        {
          "from": "team",
          "text": "Share your reports. A coordinator reads them within a day."
        },
        {
          "from": "you",
          "file": "Reports.pdf"
        }
      ],
      "foot": "Example conversation.",
      "bg": "navy"
    },
    {
      "t": "poll",
      "q": "Which country next?",
      "a": "Ghana",
      "b": "Tanzania",
      "dur": 2.8,
      "bg": "navy"
    }
  ],
  "next": "Knee replacement: what moves the price",
  "cover": {
    "line": "*9,357* from Kenya",
    "sub": "Medical visitors to India in 2025."
  },
  "caption": "9,357 medical-purpose arrivals from Kenya to India in 2025, among India's top 10 medical-visitor countries.\n\nYou're not the first, and you don't have to figure it out alone. Share your case (free): link in bio.\n\nDay 14 of 30.",
  "hashtags": "#kenya #medicaltourism #nairobi #india #curavia30",
  "sources": [
    "Kenya 9,357 medical-purpose arrivals, 2025, top 10: Ministry of Tourism data via Business Today / ThePrint (re-check)"
  ],
  "share": "someone in Kenya who needs a specialist",
  "hook": "stat on a map"
});
