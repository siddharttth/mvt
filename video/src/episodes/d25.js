import { episode } from "./_kit.js";

// Day 25: 3 myths, busted
export default episode({
  "id": "d25",
  "day": 25,
  "slug": "three-myths",
  "audience": "west",
  "title": "3 myths, busted",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "hospital",
        "variant": "network"
      },
      "lines": [
        "3 myths about",
        "medical travel.",
        "*Busted.*"
      ],
      "dur": 3.0,
      "bg": "lime"
    },
    {
      "t": "mythFact",
      "myth": "I'll be on my own after I fly home.",
      "fact": "*Video check-ups* with your Indian surgeon, and records for your own doctor.",
      "dur": 4.0,
      "bg": "lime"
    },
    {
      "t": "mythFact",
      "myth": "I have to arrange everything.",
      "fact": "We arrange *pickup, hotel and admission*. You book flights; we tell you what and when.",
      "dur": 4.2,
      "bg": "navy"
    },
    {
      "t": "mythFact",
      "myth": "It costs money to ask.",
      "fact": "Sharing your case is *free*.",
      "dur": 3.6,
      "bg": "lime"
    },
    {
      "t": "poll",
      "q": "Which myth surprised you most?",
      "a": "Myth 1",
      "b": "Myth 3",
      "dur": 2.8,
      "bg": "lime"
    }
  ],
  "next": "You flew home. Now what?",
  "cover": {
    "line": "3 myths about medical travel. *Busted.*",
    "sub": "Which one did you believe?"
  },
  "caption": "3 myths about medical travel:\n1) I'll be on my own after I fly home.\n2) I have to arrange everything.\n3) It costs money to ask.\n\nWhich one did you believe? Tell us below. Day 25 of 30.",
  "hashtags": "#mythbusting #medicaltourism #healthcare #patientsupport #curavia30",
  "sources": [
    "Video follow-ups, pickup, hotel, admission, free to share: Curavia service description"
  ],
  "share": "someone who believes one of these myths",
  "hook": "myths"
});
