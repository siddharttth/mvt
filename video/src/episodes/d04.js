import { episode } from "./_kit.js";

// Day 4: India visa in 4 steps
export default episode({
  "id": "d04",
  "day": 4,
  "slug": "visa-4-steps",
  "audience": "africa",
  "title": "India visa in 4 steps",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "visa"
      },
      "lines": [
        "India medical visa",
        "in *4 steps*."
      ],
      "dur": 3.4,
      "bg": "navy"
    },
    {
      "t": "list",
      "title": "The *e-Medical* visa",
      "items": [
        {
          "t": "Get a letter from the hospital",
          "ic": "hospital"
        },
        {
          "t": "Apply online, at least 4 days ahead",
          "ic": "doc"
        },
        {
          "t": "Receive your e-visa",
          "ic": "check"
        },
        {
          "t": "Fly. Up to 2 family attendants can apply too",
          "ic": "plane"
        }
      ],
      "mode": "timeline",
      "bg": "lime",
      "step": 0.62,
      "foot": "Official portal: indianvisaonline.gov.in. Rules change: always check.",
      "art": {
        "type": "calendar",
        "days": 4,
        "total": 14,
        "label": "Apply 4+ days ahead",
        "flyAfter": true
      }
    },
    {
      "t": "stats",
      "title": "Is your country *listed?*",
      "tiles": [
        {
          "to": 38,
          "label": "African countries on the e-Medical visa list, including Kenya, Ghana, Tanzania, Uganda, South Africa and Zambia"
        }
      ],
      "foot": "Indian e-Visa portal. Not listed? Ask the Indian High Commission about a medical visa.",
      "dur": 4.2,
      "bg": "navy",
      "art": {
        "type": "flatMap",
        "center": [
          17,
          2
        ],
        "scale": 440,
        "highlight": {
          "kenya": "#35858E",
          "ghana": "#35858E",
          "tanzania": "#35858E",
          "uganda": "#35858E",
          "southafrica": "#35858E",
          "zambia": "#35858E"
        }
      }
    },
    {
      "t": "poll",
      "q": "Which step worries you most?",
      "a": "The visa",
      "b": "Finding a hospital",
      "dur": 2.8,
      "bg": "navy"
    }
  ],
  "next": "5 questions every hospital must answer",
  "cover": {
    "line": "India visa in *4 steps*",
    "sub": "The e-Medical visa, simply."
  },
  "caption": "The India e-Medical visa in 4 steps: hospital letter, apply online (at least 4 days ahead), receive your e-visa, fly. Up to 2 family attendants can apply too.\n\n38 African countries are on the e-visa list, including Kenya, Ghana, Tanzania, Uganda, South Africa and Zambia. Not listed? Ask the Indian High Commission.\n\nAlways check the official portal: indianvisaonline.gov.in. Day 4 of 30.",
  "hashtags": "#indiavisa #medicalvisa #kenya #ghana #curavia30",
  "sources": [
    "Up to 2 attendants, apply at least 4 days ahead: indianvisaonline.gov.in",
    "38 African countries listed for e-Visa: official portal list (re-check before posting)",
    "Do not state visa validity: the portal contradicts itself"
  ],
  "share": "someone planning treatment in India",
  "hook": "visual: visa office"
});
