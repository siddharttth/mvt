import { episode } from "./_kit.js";

// Day 3: 28% skipped care
export default episode({
  "id": "d03",
  "day": 3,
  "slug": "skipped-care",
  "audience": "west",
  "title": "28% skipped care",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "peopleGrid",
        "lit": 28
      },
      "lines": [
        "of US adults skipped care",
        "because of cost."
      ],
      "dur": 3.8,
      "bg": "lime",
      "counter": {
        "to": 28,
        "suffix": "%",
        "label": "in the past year"
      },
      "foot": "KFF, May 2026."
    },
    {
      "t": "mythFact",
      "myth": "My insurance will pay for surgery abroad.",
      "fact": "Medicare usually doesn't cover care outside the US. *Check your own plan* first.",
      "dur": 4.6,
      "bg": "lime",
      "source": "Medicare.gov. Private insurers vary: ask yours in writing."
    },
    {
      "t": "list",
      "title": "Ask your insurer *3 things*",
      "items": [
        "Do you pay for care outside the US?",
        "Do I need approval before I go?",
        "What if there's a complication at home?"
      ],
      "mode": "number",
      "bg": "lime",
      "step": 0.62,
      "art": {
        "type": "shield",
        "variant": "checks"
      }
    },
    {
      "t": "poll",
      "q": "Have you skipped care because of cost?",
      "a": "Yes",
      "b": "No",
      "dur": 2.8,
      "bg": "lime"
    }
  ],
  "next": "India visa in 4 steps",
  "cover": {
    "line": "*28%* skipped care",
    "sub": "Because of cost."
  },
  "caption": "28% of US adults skipped or postponed care because of cost in the past year (KFF, May 2026).\n\nIf you're thinking about care abroad, check your insurance first: Medicare usually doesn't cover care outside the US.\n\nCuravia: free to share your case, quotes from 2 to 3 hospitals. Link in bio. Day 3 of 30.",
  "hashtags": "#healthcarecosts #medicaldebt #insurance #medicaltourism #curavia30",
  "sources": [
    "28% skipped or postponed care because of cost, past year: KFF, May 2026",
    "Medicare usually doesn't cover care outside the US: Medicare.gov"
  ],
  "share": "anyone who has put off care because of cost",
  "hook": "visual: 100 people"
});
