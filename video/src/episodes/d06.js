import { episode } from "./_kit.js";

// Day 6: Someone holds a sign with your name
export default episode({
  "id": "d06",
  "day": 6,
  "slug": "airport-pickup",
  "audience": "africa",
  "title": "Someone holds a sign with your name",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "meet",
        "variant": "airport",
        "name": "AMINA"
      },
      "lines": [
        "You land.",
        "*Someone* holds a sign",
        "with your name."
      ],
      "dur": 3.4,
      "bg": "navy"
    },
    {
      "t": "list",
      "title": "Door to *door*",
      "items": [
        {
          "t": "We meet you at the airport",
          "ic": "plane"
        },
        {
          "t": "A local SIM in your hand",
          "ic": "phone"
        },
        {
          "t": "A hotel minutes from the hospital",
          "ic": "bed"
        },
        {
          "t": "An interpreter if you need one",
          "ic": "users"
        },
        {
          "t": "Your coordinator at the hospital",
          "ic": "shield"
        }
      ],
      "mode": "timeline",
      "bg": "lime",
      "step": 0.62,
      "foot": "How Curavia works. You book flights and the visa; we tell you what and when."
    },
    {
      "t": "statement",
      "lines": [
        "Ethiopian Airlines",
        "flies *to India.*"
      ],
      "dur": 3.4,
      "bg": "navy",
      "foot": "Ethiopian Airlines flies to Delhi, Mumbai, Bengaluru, Ahmedabad and Chennai (June 2025). IndiGo flies Nairobi to Mumbai nonstop (since 2023). Check current schedules.",
      "art": {
        "type": "airlines"
      },
      "artW": 640
    },
    {
      "t": "poll",
      "q": "What would help most on arrival?",
      "a": "Airport pickup",
      "b": "A local SIM",
      "dur": 2.8,
      "bg": "navy"
    }
  ],
  "next": "What does Curavia cost you?",
  "cover": {
    "line": "Someone holds a *sign* with your name",
    "sub": "Airport to hospital, handled."
  },
  "caption": "You land in India and someone is waiting with a sign with your name: airport pickup, a local SIM, a hotel close to the hospital, an interpreter if you need one.\n\nFlights: Ethiopian Airlines serves Delhi, Mumbai, Bengaluru, Ahmedabad and Chennai; IndiGo flies Nairobi to Mumbai nonstop. Check current schedules.\n\nDay 6 of 30.",
  "hashtags": "#medicaltravel #india #kenya #ethiopia #curavia30",
  "sources": [
    "Ethiopian Airlines serves 5 Indian cities (June 2025); IndiGo Nairobi to Mumbai nonstop since 2023: airline announcements (re-check)",
    "Airport pickup, SIM, hotel, interpreter: Curavia service description"
  ],
  "share": "someone travelling for treatment",
  "hook": "visual: meeting"
});
