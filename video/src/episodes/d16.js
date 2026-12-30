import { episode } from "./_kit.js";

// Day 16: Heart patients: send these 4 reports
export default episode({
  "id": "d16",
  "day": 16,
  "slug": "heart-4-reports",
  "audience": "africa",
  "title": "Heart patients: send these 4 reports",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "treatment",
        "kind": "heart",
        "extra": "ecg"
      },
      "lines": [
        "Heart patients:",
        "send these",
        "*4 reports* first."
      ],
      "dur": 3.2,
      "bg": "lime"
    },
    {
      "t": "list",
      "title": "Before you *travel*",
      "items": [
        "Coronary angiogram report and images",
        "Echocardiogram and ECG",
        "Recent blood tests, including kidney function",
        "Your medicines, especially blood thinners"
      ],
      "mode": "check",
      "bg": "lime",
      "step": 0.7,
      "foot": "Chest pain at rest or fainting needs emergency care where you are.",
      "art": {
        "type": "reports"
      }
    },
    {
      "t": "statement",
      "lines": [
        "Ask the surgeon:",
        "*is a stent* an option",
        "for me?"
      ],
      "dur": 3.0,
      "bg": "navy"
    },
    {
      "t": "poll",
      "q": "Would you ask for a second opinion first?",
      "a": "Always",
      "b": "Sometimes",
      "dur": 2.8,
      "bg": "navy"
    }
  ],
  "next": "Hip replacement: how long do you stay?",
  "cover": {
    "line": "Heart patients: send these *4 reports*",
    "sub": "Before you travel."
  },
  "caption": "Heart patients: send these 4 reports first: angiogram, echocardiogram and ECG, recent blood tests, and your medicines.\n\nChest pain at rest or fainting needs emergency care where you are. Day 16 of 30.",
  "hashtags": "#heartsurgery #cardiology #africa #secondopinion #curavia30",
  "sources": [
    "Reports and warnings: Curavia heart bypass guide"
  ],
  "share": "someone with heart disease",
  "hook": "treatment + ECG"
});
