import { episode } from "./_kit.js";

// Day 28: Share your case in 5 minutes
export default episode({
  "id": "d28",
  "day": 28,
  "slug": "phone-5-minutes",
  "audience": "africa",
  "title": "Share your case in 5 minutes",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "phone"
      },
      "lines": [
        "Share your case",
        "in *5 minutes*.",
        "From your phone."
      ],
      "dur": 3.2,
      "bg": "navy"
    },
    {
      "t": "chat",
      "title": "Just *talk* to us.",
      "bubbles": [
        {
          "from": "team",
          "text": "Hi, I'm from the Curavia team. What's your name?"
        },
        {
          "from": "you",
          "text": "Amina."
        },
        {
          "from": "team",
          "text": "Lovely to meet you, Amina. Which country are you in?"
        },
        {
          "from": "you",
          "text": "Kenya."
        }
      ],
      "foot": "Example conversation.",
      "bg": "lime"
    },
    {
      "t": "statement",
      "lines": [
        "Sign up with your",
        "*phone number*",
        "or email."
      ],
      "dur": 2.6,
      "bg": "navy",
      "art": {
        "type": "journey"
      }
    },
    {
      "t": "poll",
      "q": "Phone or email to sign up?",
      "a": "Phone",
      "b": "Email",
      "dur": 2.8,
      "bg": "navy"
    }
  ],
  "next": "30 days, 5 things to remember",
  "cover": {
    "line": "Share your case in *5 minutes*",
    "sub": "From your phone."
  },
  "caption": "Share your case in about 5 minutes, from your phone. Sign up with your phone number or email, tell us what's going on, upload your reports.\n\nFree. Link in bio. Day 28 of 30.",
  "hashtags": "#sharemycase #medicaltravel #africa #kenya #curavia30",
  "sources": [
    "Phone or email sign-in; about 5 minutes: Curavia app and website"
  ],
  "share": "someone who needs help getting started",
  "hook": "phone"
});
