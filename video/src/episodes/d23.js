import { episode } from "./_kit.js";

// Day 23: 10 hospitals, 5 cities
export default episode({
  "id": "d23",
  "day": 23,
  "slug": "ten-hospitals",
  "audience": "west",
  "title": "10 hospitals, 5 cities",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "flatMap",
        "center": [
          80,
          22
        ],
        "scale": 1000,
        "highlight": {
          "india": "#35858E"
        },
        "pins": [
          {
            "name": "Delhi",
            "at": "delhi",
            "side": "r"
          },
          {
            "name": "Mumbai",
            "at": "mumbai",
            "side": "l"
          },
          {
            "name": "Chennai",
            "at": "chennai",
            "side": "r",
            "dy": 12
          },
          {
            "name": "Bengaluru",
            "at": "bengaluru",
            "side": "l",
            "dy": 6
          }
        ]
      },
      "lines": [
        "hospitals we work",
        "with in India."
      ],
      "dur": 3.8,
      "bg": "navy",
      "counter": {
        "to": 10,
        "label": "in 5 cities"
      },
      "foot": "Gurugram, New Delhi, Mumbai, Chennai and Bengaluru."
    },
    {
      "t": "stats",
      "title": "On the *hospitals* page",
      "tiles": [
        {
          "to": 10,
          "label": "hospitals"
        },
        {
          "to": 73,
          "label": "doctors listed, with titles and expertise"
        }
      ],
      "foot": "Details are provided by each hospital.",
      "dur": 3.8,
      "bg": "navy",
      "art": {
        "type": "hospital",
        "variant": "network"
      }
    },
    {
      "t": "statement",
      "lines": [
        "Share your case.",
        "A coordinator suggests",
        "*2 or 3* hospitals."
      ],
      "dur": 3.0,
      "bg": "lime"
    },
    {
      "t": "poll",
      "q": "Which city first?",
      "a": "Delhi NCR",
      "b": "Mumbai",
      "dur": 2.8,
      "bg": "lime"
    }
  ],
  "next": "Why India? Not only price",
  "cover": {
    "line": "*10 hospitals.* 5 cities.",
    "sub": "And 73 doctors listed."
  },
  "caption": "10 hospitals in 5 Indian cities: Gurugram, New Delhi, Mumbai, Chennai and Bengaluru, with 73 doctors listed with their titles and expertise.\n\nShare your case and a coordinator suggests 2 or 3 hospitals that suit it. Day 23 of 30.",
  "hashtags": "#hospitals #india #medicaltourism #healthcare #curavia30",
  "sources": [
    "10 hospitals, 5 cities, 73 doctors: Curavia hospitals directory, Dec 2026 (recount before posting)"
  ],
  "share": "someone choosing a hospital",
  "hook": "stat on a map"
});
