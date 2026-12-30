import { episode } from "./_kit.js";

// Day 5: 5 questions every hospital must answer
export default episode({
  "id": "d05",
  "day": 5,
  "slug": "five-questions",
  "audience": "west",
  "title": "5 questions every hospital must answer",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "hospital",
        "variant": "questions"
      },
      "lines": [
        "5 questions",
        "*every* hospital",
        "must answer."
      ],
      "dur": 3.2,
      "bg": "lime"
    },
    {
      "t": "list",
      "title": "Ask them *all five*",
      "items": [
        "What exactly is in the price? What's extra?",
        "Who will operate, and how often do they do it?",
        "Is the hospital accredited (NABH or JCI)?",
        "What if there's a complication?",
        "What follow-up will I need at home?"
      ],
      "mode": "number",
      "bg": "lime",
      "step": 0.72
    },
    {
      "t": "statement",
      "lines": [
        "Curavia asks them",
        "*for you*.",
        "Then you compare."
      ],
      "dur": 2.8,
      "bg": "navy",
      "art": {
        "type": "reports"
      }
    },
    {
      "t": "poll",
      "q": "What matters most when you choose?",
      "a": "Price",
      "b": "The surgeon",
      "dur": 2.8,
      "bg": "lime"
    }
  ],
  "next": "Someone holds a sign with your name",
  "cover": {
    "line": "5 questions *every* hospital must answer",
    "sub": "Save this."
  },
  "caption": "Before you book surgery anywhere, ask every hospital these 5 questions: what's in the price, who operates, accreditation, what happens in a complication, and what follow-up you'll need at home.\n\nSave this for later. Share it with someone who's comparing hospitals. Day 5 of 30.",
  "hashtags": "#questionstoask #surgeryabroad #medicaltourism #healthcare #curavia30",
  "sources": [
    "Question list: Curavia treatment guides (hospital questions)"
  ],
  "share": "someone comparing hospitals",
  "hook": "question"
});
