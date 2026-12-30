import { episode } from "./_kit.js";

// Day 2: A second opinion without flying
export default episode({
  "id": "d02",
  "day": 2,
  "slug": "opinion-without-flying",
  "audience": "africa",
  "title": "A second opinion without flying",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "flatMap",
        "center": [
          17,
          2
        ],
        "scale": 440
      },
      "lines": [
        "have no radiotherapy",
        "unit."
      ],
      "dur": 4.0,
      "bg": "navy",
      "counter": {
        "to": 20,
        "suffix": "+",
        "label": "African countries"
      },
      "foot": "IAEA, c.2022: more than 20 African countries have no radiotherapy unit."
    },
    {
      "t": "statement",
      "lines": [
        "Cancer doesn't wait.",
        "An *opinion* can *travel*."
      ],
      "dur": 2.8,
      "bg": "lime",
      "art": {
        "type": "reports"
      }
    },
    {
      "t": "list",
      "title": "An opinion, *without flying*",
      "items": [
        "Share your reports from your phone",
        "2 to 3 hospitals reply in 48 to 72 hours",
        "Talk to the doctor by video",
        "Decide in your own time"
      ],
      "mode": "number",
      "bg": "lime",
      "step": 0.62,
      "foot": "General information, not medical advice.",
      "art": {
        "type": "videocall"
      }
    },
    {
      "t": "poll",
      "q": "Has your country lacked the specialist you needed?",
      "a": "Yes",
      "b": "Not yet",
      "dur": 2.8,
      "bg": "navy"
    }
  ],
  "next": "28% skipped care",
  "cover": {
    "line": "An opinion that *travels*",
    "sub": "Without buying a flight."
  },
  "caption": "More than 20 African countries have no radiotherapy unit (IAEA). Waiting for a specialist at home is not the only route.\n\nShare your reports with Curavia (free), hear from 2 to 3 hospitals in India in 48 to 72 hours, and talk to the doctor by video before you decide.\n\nLink in bio. Day 2 of 30.",
  "hashtags": "#cancercare #secondopinion #medicaltourism #africahealth #curavia30",
  "sources": [
    "More than 20 African countries have no radiotherapy unit; over 70% of Africans lack access: IAEA, c.2022",
    "2 to 3 hospitals, 48 to 72 hours, free: Curavia (team to confirm)"
  ],
  "share": "someone waiting to see a specialist",
  "hook": "stat on a map"
});
