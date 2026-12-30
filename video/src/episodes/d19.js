import { episode } from "./_kit.js";

// Day 19: Weight-loss surgery abroad
export default episode({
  "id": "d19",
  "day": 19,
  "slug": "weight-loss-followup",
  "audience": "west",
  "title": "Weight-loss surgery abroad",
  "scenes": [
    {
      "t": "statement",
      "lines": [
        "Weight-loss surgery",
        "abroad?",
        "*Plan the follow-up*",
        "first."
      ],
      "dur": 3.0,
      "bg": "navy"
    },
    {
      "t": "list",
      "title": "Agree these *before* you fly",
      "items": [
        "Who looks after you at home",
        "Dietary advice and supplements",
        "Regular blood tests",
        "No flying for 10 days after abdominal surgery"
      ],
      "mode": "number",
      "bg": "lime",
      "step": 0.7,
      "foot": "Curavia weight-loss guide; US CDC Yellow Book."
    },
    {
      "t": "mythFact",
      "myth": "Surgery is the finish line.",
      "fact": "It's the *start*. The follow-up lasts a lifetime.",
      "dur": 4.2,
      "bg": "navy",
      "source": "Curavia weight-loss surgery guide."
    }
  ],
  "next": "IVF in India: what the law says",
  "cover": {
    "line": "Weight-loss surgery abroad? *Follow-up first*",
    "sub": "The part nobody plans."
  },
  "caption": "Weight-loss surgery abroad: plan the follow-up first. Agree who looks after you at home, the dietary advice and supplements, regular blood tests, and the CDC's no-flying window of 10 days after abdominal surgery.\n\nDay 19 of 30.",
  "hashtags": "#bariatric #weightlossjourney #medicaltourism #followup #curavia30",
  "sources": [
    "Follow-up needs: Curavia weight-loss surgery guide",
    "No flying 10 days after abdominal surgery: US CDC Yellow Book"
  ],
  "share": "someone considering weight-loss surgery"
});
