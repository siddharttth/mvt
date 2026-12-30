import { episode } from "./_kit.js";

// Day 26: You flew home. Now what?
export default episode({
  "id": "d26",
  "day": 26,
  "slug": "after-you-fly-home",
  "audience": "africa",
  "title": "You flew home. Now what?",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "videocall"
      },
      "lines": [
        "You flew home.",
        "*Now what?*"
      ],
      "dur": 3.2,
      "bg": "navy"
    },
    {
      "t": "versus",
      "title": "After the *flight*",
      "left": {
        "h": "Often",
        "items": [
          "Records on a USB stick",
          "Nobody to call"
        ],
        "good": false
      },
      "right": {
        "h": "With Curavia",
        "items": [
          "Video check-ups with your surgeon",
          "Records shared with your doctor",
          "We stay in touch until you're well"
        ],
        "good": true
      },
      "bg": "lime",
      "dur": 6.2
    },
    {
      "t": "statement",
      "lines": [
        "Healing doesn't end",
        "at the *airport*."
      ],
      "dur": 2.8,
      "bg": "navy",
      "art": {
        "type": "phone"
      }
    },
    {
      "t": "poll",
      "q": "After you fly home, what matters?",
      "a": "Video check-ups",
      "b": "My records",
      "dur": 2.8,
      "bg": "navy"
    }
  ],
  "next": "Choose by name, not brochure",
  "cover": {
    "line": "You flew home. *Now what?*",
    "sub": "Healing doesn't end at the airport."
  },
  "caption": "You flew home. Now what? With Curavia: video check-ups with your Indian surgeon, your records shared with your own doctor, and we stay in touch until you're well.\n\nDay 26 of 30.",
  "hashtags": "#recovery #followup #medicaltravel #africa #curavia30",
  "sources": [
    "Video check-ups, records, staying in touch: Curavia service description"
  ],
  "share": "someone recovering at home",
  "hook": "open loop"
});
