import { episode } from "./_kit.js";

// Day 21: Meet the one person who looks after you
export default episode({
  "id": "d21",
  "day": 21,
  "slug": "meet-coordinator",
  "audience": "west",
  "title": "Meet the one person who looks after you",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "meet",
        "variant": "handshake"
      },
      "lines": [
        "*1* coordinator.",
        "From the airport",
        "to the *flight home*."
      ],
      "dur": 3.4,
      "bg": "navy"
    },
    {
      "t": "chat",
      "title": "Your *coordinator*",
      "bubbles": [
        {
          "from": "you",
          "text": "Landing Thursday, 06:40."
        },
        {
          "from": "team",
          "text": "Ravi will hold a board with your name at Terminal 3."
        },
        {
          "from": "you",
          "text": "Thank you!"
        },
        {
          "from": "team",
          "text": "Pre-op tests tomorrow at 9. Please don't eat after midnight."
        }
      ],
      "foot": "Example conversation, based on a typical day.",
      "bg": "lime"
    },
    {
      "t": "statement",
      "lines": [
        "Your family gets",
        "*updates* too."
      ],
      "dur": 2.6,
      "bg": "navy",
      "art": {
        "type": "phone"
      }
    },
    {
      "t": "poll",
      "q": "Want one person to call?",
      "a": "Yes please",
      "b": "I'm fine alone",
      "dur": 2.8,
      "bg": "lime"
    }
  ],
  "next": "How to read a hospital quote",
  "cover": {
    "line": "Meet the *one person* who looks after you",
    "sub": "Airport to flight home."
  },
  "caption": "Meet your coordinator: one person from the airport to the flight home. Meets you at arrival, keeps you and your family updated, is at the hospital or one call away.\n\nDay 21 of 30.",
  "hashtags": "#patientjourney #coordinator #medicaltravel #healthcare #curavia30",
  "sources": [
    "One coordinator, airport to flight home: Curavia service description (conversation is an illustrated example)"
  ],
  "share": "someone travelling alone for treatment",
  "hook": "visual: meeting"
});
