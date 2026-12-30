import { episode } from "./_kit.js";

// Day 7: What does Curavia cost you?
export default episode({
  "id": "d07",
  "day": 7,
  "slug": "what-free-means",
  "audience": "west",
  "title": "What does Curavia cost you?",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "tag",
        "text": "$0"
      },
      "lines": [
        "What does",
        "*Curavia* cost you?"
      ],
      "dur": 3.2,
      "bg": "lime"
    },
    {
      "t": "versus",
      "title": "Let's be *honest*",
      "left": {
        "h": "Free",
        "items": [
          "Sharing your case",
          "A coordinator reads it",
          "Hospital opinions and quotes"
        ],
        "good": true
      },
      "right": {
        "h": "You pay for",
        "items": [
          "Treatment, as on your quote",
          "Flights and hotel",
          "Visa fees"
        ],
        "good": true
      },
      "bg": "lime",
      "dur": 6.0
    },
    {
      "t": "poll",
      "q": "Does *free* to share change things?",
      "a": "Yes, I'd try it",
      "b": "I'd want to know more",
      "dur": 2.8,
      "bg": "lime"
    }
  ],
  "next": "You don't have to go alone",
  "cover": {
    "line": "What does Curavia *cost*?",
    "sub": "Let's be honest."
  },
  "caption": "Sharing your case with Curavia is free. A coordinator reads it and 2 to 3 hospitals reply with an opinion and an itemised quote.\n\nYou pay for treatment (it's on your quote), flights and hotel, and visa fees.\n\nDay 7 of 30. Link in bio.",
  "hashtags": "#transparency #healthcarecosts #medicaltourism #curavia30 #howitworks",
  "sources": [
    "Free to share your case; you pay for treatment: Curavia FAQ"
  ],
  "share": "someone who thinks they can't afford to ask",
  "hook": "price tag"
});
