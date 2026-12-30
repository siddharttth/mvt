import { episode } from "./_kit.js";

// Day 18: Back pain: 3 signs that can't wait
export default episode({
  "id": "d18",
  "day": 18,
  "slug": "spine-red-flags",
  "audience": "africa",
  "title": "Back pain: 3 signs that can't wait",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "treatment",
        "kind": "spine",
        "extra": "warning"
      },
      "lines": [
        "Back pain?",
        "*3 signs* can't",
        "wait for a flight."
      ],
      "dur": 3.2,
      "bg": "lime"
    },
    {
      "t": "list",
      "title": "Go to a hospital *now*",
      "items": [
        {
          "t": "Sudden weakness in the legs",
          "ic": "alert"
        },
        {
          "t": "Numbness around the groin",
          "ic": "alert"
        },
        {
          "t": "Loss of bladder or bowel control",
          "ic": "alert"
        }
      ],
      "mode": "check",
      "bg": "lime",
      "step": 0.8,
      "foot": "These can be an emergency. Be seen where you are, immediately."
    },
    {
      "t": "statement",
      "lines": [
        "Planned surgery?",
        "Send the *MRI images*,",
        "not just the report."
      ],
      "dur": 3.0,
      "bg": "navy",
      "art": {
        "type": "phone"
      }
    },
    {
      "t": "poll",
      "q": "Have you ignored back pain?",
      "a": "Yes",
      "b": "Never",
      "dur": 2.8,
      "bg": "navy"
    }
  ],
  "next": "Weight-loss surgery abroad",
  "cover": {
    "line": "Back pain: *3 signs* that can't wait",
    "sub": "Save this. Share it."
  },
  "caption": "Back pain with sudden leg weakness, numbness around the groin, or loss of bladder or bowel control can be an emergency. Go to a hospital where you are, immediately. Don't plan international travel first.\n\nPlanning surgery? Send the MRI images, not just the report. Day 18 of 30.",
  "hashtags": "#backpain #spine #healthawareness #emergency #curavia30",
  "sources": [
    "Red flags and MRI images advice: Curavia spine surgery guide"
  ],
  "share": "anyone with back pain",
  "hook": "warning"
});
