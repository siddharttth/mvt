import { episode } from "./_kit.js";

// Day 24: Why India? Not only price
export default episode({
  "id": "d24",
  "day": 24,
  "slug": "why-india",
  "audience": "africa",
  "title": "Why India? Not only price",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "globe",
        "from": [
          10,
          8
        ],
        "to": [
          70,
          20
        ],
        "arcs": [
          [
            "nairobi",
            "delhi"
          ],
          [
            "accra",
            "mumbai"
          ]
        ],
        "pins": [
          {
            "name": "India",
            "at": [
              78,
              22
            ],
            "big": true
          }
        ],
        "highlight": {
          "india": "#35858E"
        }
      },
      "lines": [
        "Why India?",
        "It's *not only*",
        "about price."
      ],
      "dur": 3.4,
      "bg": "navy"
    },
    {
      "t": "list",
      "title": "What else you *get*",
      "items": [
        "Hospital replies in 48 to 72 hours",
        "Doctors listed with their expertise",
        "Accreditations shown: NABH, JCI (verify them)",
        "One coordinator, airport to flight home"
      ],
      "mode": "check",
      "bg": "lime",
      "step": 0.72,
      "art": {
        "type": "journey"
      }
    },
    {
      "t": "statement",
      "lines": [
        "Compare *first*.",
        "Decide *later*."
      ],
      "dur": 2.6,
      "bg": "navy"
    },
    {
      "t": "poll",
      "q": "Why would you travel?",
      "a": "A specialist",
      "b": "Speed",
      "dur": 2.8,
      "bg": "navy"
    }
  ],
  "next": "3 myths, busted",
  "cover": {
    "line": "Why India? *Not only* price",
    "sub": "What else you get."
  },
  "caption": "Why India? It's not only about price: hospital replies in 48 to 72 hours, doctors listed with their expertise, accreditations shown (verify them), and one coordinator from the airport to the flight home.\n\nCompare first. Decide later. Day 24 of 30.",
  "hashtags": "#whyindia #medicaltravel #africa #healthcare #curavia30",
  "sources": [
    "Service features: Curavia; accreditations are reported by each hospital: verify on NABH / JCI sites"
  ],
  "share": "someone who thinks India is only about price",
  "hook": "globe"
});
