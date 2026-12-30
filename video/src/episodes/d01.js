import { episode } from "./_kit.js";

// Day 1: The 7.4 million queue
export default episode({
  "id": "d01",
  "day": 1,
  "slug": "nhs-queue",
  "audience": "west",
  "title": "The 7.4 million queue",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "queue"
      },
      "lines": [
        "on the NHS waiting",
        "list in England."
      ],
      "dur": 4.0,
      "bg": "navy",
      "counter": {
        "to": 7.4,
        "decimals": 1,
        "suffix": " million",
        "label": "pathways"
      },
      "foot": "NHS England RTT statistics, Oct 2026. Pathways, not people."
    },
    {
      "t": "stats",
      "title": "How long do they *wait?*",
      "tiles": [
        {
          "to": 65.8,
          "decimals": 1,
          "suffix": "%",
          "label": "treated within 18 weeks. The standard is 92%."
        },
        {
          "to": 12.1,
          "decimals": 1,
          "label": "weeks: the median wait"
        },
        {
          "to": 119966,
          "label": "waiting more than a year (52+ weeks)"
        }
      ],
      "foot": "NHS England RTT statistics, Oct 2026.",
      "dur": 4.4,
      "bg": "navy"
    },
    {
      "t": "statement",
      "lines": [
        "You can *wait*.",
        "Or you can get a",
        "*second opinion* in",
        "72 hours."
      ],
      "dur": 3.2,
      "bg": "lime",
      "art": {
        "type": "clock",
        "hours": 72
      }
    },
    {
      "t": "list",
      "title": "How it *works*",
      "items": [
        "Share your case. It's free.",
        "2 to 3 hospitals in India reply in 48 to 72 hours",
        "Compare, then decide in your own time"
      ],
      "mode": "number",
      "bg": "lime",
      "step": 0.62,
      "art": {
        "type": "journey"
      }
    },
    {
      "t": "poll",
      "q": "Would you wait, or explore other options?",
      "a": "I'd wait",
      "b": "I'd explore options",
      "dur": 2.8,
      "bg": "lime"
    }
  ],
  "next": "A second opinion without flying",
  "cover": {
    "line": "The *7.4 million* queue",
    "sub": "What if you didn't have to wait?"
  },
  "caption": "7.4 million treatment pathways are waiting in England. 65.8% are seen within 18 weeks; the standard is 92%.\n\nWaiting is one option. A second opinion in 72 hours is another.\n\nSharing your case with Curavia is free: 2 to 3 hospitals in India reply with an opinion and an itemised quote. Link in bio.\n\nDay 1 of 30. Follow for tomorrow.",
  "hashtags": "#nhswaitinglist #healthcare #medicaltourism #secondopinion #curavia30",
  "sources": [
    "7.4M pathways, 65.8% within 18 weeks, median 12.1 weeks, 119,966 over 52 weeks: NHS England RTT statistics, Oct 2026",
    "Standard of 92% within 18 weeks: NHS Constitution",
    "2 to 3 hospitals, 48 to 72 hours, free to share: Curavia (team to confirm the 48 to 72 hour promise)"
  ],
  "share": "someone on an NHS waiting list",
  "hook": "visual: the queue"
});
