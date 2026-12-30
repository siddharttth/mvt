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
      "t": "numberHook",
      "tag": "USA",
      "lead": "of US adults skipped care because of *cost*",
      "to": 28,
      "suffix": "%",
      "sub": "in the past year.",
      "foot": "KFF, May 2026.",
      "dur": 3.2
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
      "step": 0.62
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
  "share": "anyone who has put off care because of cost"
});
