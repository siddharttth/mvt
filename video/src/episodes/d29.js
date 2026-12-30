import { episode } from "./_kit.js";

// Day 29: 30 days, 5 things to remember
export default episode({
  "id": "d29",
  "day": 29,
  "slug": "recap",
  "audience": "west",
  "title": "30 days, 5 things to remember",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "journey"
      },
      "lines": [
        "Day 29.",
        "*5 things*",
        "to remember."
      ],
      "dur": 3.0,
      "bg": "lime"
    },
    {
      "t": "list",
      "title": "Remember *these*",
      "items": [
        "Share your case: it's free",
        "2 to 3 hospitals reply in 48 to 72 hours",
        "One coordinator, door to door",
        "Check accreditation and get it in writing",
        "Plan the follow-up before you fly"
      ],
      "mode": "number",
      "bg": "lime",
      "step": 0.72,
      "art": {
        "type": "journey"
      }
    },
    {
      "t": "poll",
      "q": "Which of the 5 mattered most?",
      "a": "Free to share",
      "b": "A follow-up plan",
      "dur": 2.8,
      "bg": "lime"
    }
  ],
  "next": "Your move",
  "cover": {
    "line": "5 things to *remember*",
    "sub": "The 30-day recap."
  },
  "caption": "Day 29: 5 things to remember. Share your case (free). 2 to 3 hospitals reply in 48 to 72 hours. One coordinator, door to door. Check accreditation and get it in writing. Plan the follow-up before you fly.\n\nTomorrow is the last day. Day 29 of 30.",
  "hashtags": "#recap #medicaltourism #healthcare #checklist #curavia30",
  "sources": [
    "Recap of earlier days; sources are on those days"
  ],
  "share": "someone who has been following along",
  "hook": "recap"
});
