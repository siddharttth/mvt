import { episode } from "./_kit.js";

// Day 12: Cancer: get an opinion first
export default episode({
  "id": "d12",
  "day": 12,
  "slug": "cancer-opinion-first",
  "audience": "africa",
  "title": "Cancer: get an opinion first",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "treatment",
        "kind": "ribbon"
      },
      "lines": [
        "Cancer diagnosis?",
        "*Opinion first.*",
        "Travel second."
      ],
      "dur": 3.2,
      "bg": "lime"
    },
    {
      "t": "list",
      "title": "Send these *4 things*",
      "items": [
        "Biopsy or pathology report",
        "PET-CT, CT or MRI scans",
        "Treatment so far, with dates",
        "Blood tests and medicines"
      ],
      "mode": "check",
      "bg": "lime",
      "step": 0.62,
      "foot": "Curavia cancer guide. General information, not medical advice.",
      "art": {
        "type": "reports"
      }
    },
    {
      "t": "statement",
      "lines": [
        "Ask your *own* cancer doctor",
        "how fast treatment",
        "must start."
      ],
      "dur": 3.0,
      "bg": "navy",
      "foot": "Don't delay treatment to travel.",
      "art": {
        "type": "videocall"
      }
    },
    {
      "t": "poll",
      "q": "After a diagnosis, first step?",
      "a": "Second opinion",
      "b": "Start treatment",
      "dur": 2.8,
      "bg": "navy"
    }
  ],
  "next": "72 hours from sharing to opinions",
  "cover": {
    "line": "Cancer? Get an *opinion* first",
    "sub": "4 things to send."
  },
  "caption": "A cancer diagnosis? Get a second opinion before you decide on travel. Send: biopsy or pathology report, scans, treatment so far, blood tests and medicines.\n\nAsk your own cancer doctor how fast treatment must start. Day 12 of 30.",
  "hashtags": "#cancer #secondopinion #africa #oncology #curavia30",
  "sources": [
    "Reports to send; do not delay treatment to travel: Curavia cancer treatment guide"
  ],
  "share": "someone facing a cancer diagnosis",
  "hook": "contrarian"
});
