import { episode } from "./_kit.js";

// Day 30: Your move
export default episode({
  "id": "d30",
  "day": 30,
  "slug": "your-move",
  "audience": "africa",
  "title": "Your move",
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
          ],
          [
            "johannesburg",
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
        "Day 30.",
        "*Your move.*"
      ],
      "dur": 3.4,
      "bg": "navy"
    },
    {
      "t": "list",
      "title": "Your next *5 minutes*",
      "items": [
        {
          "t": "Share your case",
          "ic": "chat"
        },
        {
          "t": "Upload your reports",
          "ic": "report"
        },
        {
          "t": "Hear from hospitals in 48 to 72 hours",
          "ic": "hospital"
        },
        {
          "t": "Talk to the doctor",
          "ic": "video"
        },
        {
          "t": "Decide in your own time",
          "ic": "check"
        }
      ],
      "mode": "timeline",
      "bg": "lime",
      "step": 0.68,
      "art": {
        "type": "journey"
      }
    },
    {
      "t": "statement",
      "lines": [
        "Where care",
        "*crosses borders.*"
      ],
      "dur": 2.8,
      "bg": "navy",
      "art": {
        "type": "hospital",
        "variant": "network"
      }
    },
    {
      "t": "poll",
      "q": "Ready to share your case?",
      "a": "Yes",
      "b": "Need more info",
      "dur": 2.8,
      "bg": "navy"
    }
  ],
  "next": "!Thank you for 30 days.",
  "cover": {
    "line": "*Your move.*",
    "sub": "Thank you for 30 days."
  },
  "caption": "Thirty days ago you didn't know this existed. Your next 5 minutes: share your case, upload your reports, hear from hospitals in 48 to 72 hours, talk to the doctor, decide in your own time.\n\nThank you for 30 days. Link in bio. Day 30 of 30.",
  "hashtags": "#yourmove #medicaltravel #healthcare #africa #curavia30",
  "sources": [
    "Recap of earlier days; sources are on those days"
  ],
  "cta": {
    "line": "Share your case. It's free.",
    "dur": 4.2
  },
  "share": "someone who needs this today",
  "hook": "call to action"
});
