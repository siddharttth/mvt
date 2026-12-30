import { episode } from "./_kit.js";

// Day 11: No flying for 10 days
export default episode({
  "id": "d11",
  "day": 11,
  "slug": "no-fly-10-days",
  "audience": "west",
  "title": "No flying for 10 days",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "calendar",
        "days": 10,
        "total": 14,
        "label": "No flying"
      },
      "lines": [
        "after chest or abdominal",
        "surgery (US CDC)."
      ],
      "dur": 3.8,
      "bg": "lime",
      "counter": {
        "to": 10,
        "label": "days"
      },
      "foot": "US CDC Yellow Book, medical tourism. Your surgeon decides your flight date."
    },
    {
      "t": "list",
      "title": "So plan the *whole* trip",
      "items": [
        {
          "t": "Surgery, then recovery near the hospital",
          "ic": "hospital"
        },
        {
          "t": "Your surgeon clears you to fly",
          "ic": "check"
        },
        {
          "t": "Records in English for your own doctor",
          "ic": "doc"
        },
        {
          "t": "A follow-up booked at home",
          "ic": "calendar"
        }
      ],
      "mode": "timeline",
      "bg": "lime",
      "step": 0.62,
      "art": {
        "type": "journey"
      }
    },
    {
      "t": "poll",
      "q": "Did you know the 10-day rule?",
      "a": "Yes",
      "b": "No, new to me",
      "dur": 2.8,
      "bg": "lime"
    }
  ],
  "next": "Cancer: get an opinion first",
  "cover": {
    "line": "No flying for *10 days*",
    "sub": "After chest or abdominal surgery."
  },
  "caption": "The US CDC advises against flying for 10 days after chest or abdominal surgery. Your surgeon sets your flight date.\n\nPlan the whole trip: recovery near the hospital, clearance to fly, records for your own doctor, a follow-up at home. Day 11 of 30.",
  "hashtags": "#flyingaftersurgery #cdc #surgeryabroad #recovery #curavia30",
  "sources": [
    "No flying for 10 days after chest or abdominal surgery: US CDC Yellow Book, medical tourism"
  ],
  "share": "someone planning surgery abroad",
  "hook": "stat + calendar"
});
