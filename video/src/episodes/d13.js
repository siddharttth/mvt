import { episode } from "./_kit.js";

// Day 13: 72 hours from sharing to opinions
export default episode({
  "id": "d13",
  "day": 13,
  "slug": "first-72-hours",
  "audience": "west",
  "title": "72 hours from sharing to opinions",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "clock",
        "hours": 72
      },
      "lines": [
        "usually, from sharing",
        "to hospital opinions."
      ],
      "dur": 3.8,
      "bg": "navy",
      "foot": "Curavia's target. Your coordinator keeps you updated."
    },
    {
      "t": "list",
      "title": "Your first *72 hours*",
      "items": [
        {
          "t": "Day 1: you share your case (about 5 minutes)",
          "ic": "chat"
        },
        {
          "t": "Within a day: a coordinator reads it",
          "ic": "doc"
        },
        {
          "t": "48 to 72 hours: 2 to 3 hospitals reply",
          "ic": "hospital"
        },
        {
          "t": "Then: a video call with the doctor",
          "ic": "video"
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
      "q": "How fast is fast enough?",
      "a": "Under 3 days",
      "b": "Under a week",
      "dur": 2.8,
      "bg": "lime"
    }
  ],
  "next": "Kenya: 9,357",
  "cover": {
    "line": "Your first *72 hours*",
    "sub": "From sharing to opinions."
  },
  "caption": "What happens after you share your case: a coordinator reads it within a day, and 2 to 3 hospitals reply, usually within 48 to 72 hours. Then you can talk to the doctor by video.\n\nDay 13 of 30. Link in bio.",
  "hashtags": "#howitworks #medicaltourism #secondopinion #healthcare #curavia30",
  "sources": [
    "48 to 72 hours, 5 minutes, read within a day: Curavia's own promise (team to confirm)"
  ],
  "share": "someone waiting for an answer",
  "hook": "clock race"
});
