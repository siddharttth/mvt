import { episode } from "./_kit.js";

// Day 8: You don't have to go alone
export default episode({
  "id": "d08",
  "day": 8,
  "slug": "family-can-come",
  "audience": "africa",
  "title": "You don't have to go alone",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "family"
      },
      "lines": [
        "You don't have",
        "to go *alone*."
      ],
      "dur": 3.2,
      "bg": "navy"
    },
    {
      "t": "list",
      "title": "Who comes with *you*",
      "items": [
        {
          "t": "Up to 2 family attendants can apply for a visa",
          "ic": "users"
        },
        {
          "t": "A coordinator meets you at the airport",
          "ic": "plane"
        },
        {
          "t": "Your family at home hears from us too",
          "ic": "phone"
        },
        {
          "t": "A hotel close to the hospital",
          "ic": "bed"
        }
      ],
      "mode": "timeline",
      "bg": "lime",
      "step": 0.62,
      "foot": "Attendant visa: up to two per patient (official Indian e-Visa portal).",
      "art": {
        "type": "meet",
        "variant": "airport",
        "name": "HELLO"
      }
    },
    {
      "t": "statement",
      "lines": [
        "Healing is easier",
        "with *someone*",
        "beside you."
      ],
      "dur": 2.8,
      "bg": "navy",
      "art": {
        "type": "videocall"
      }
    },
    {
      "t": "poll",
      "q": "Would you travel with family?",
      "a": "Yes, always",
      "b": "I'd go alone",
      "dur": 2.8,
      "bg": "navy"
    }
  ],
  "next": "Is surgery abroad safe?",
  "cover": {
    "line": "You don't have to go *alone*",
    "sub": "Family can come. We keep them updated."
  },
  "caption": "Up to 2 family attendants can apply for a visa with you. Your coordinator meets you at the airport, and your family at home gets updates too.\n\nDay 8 of 30.",
  "hashtags": "#family #medicalvisa #caregivers #kenya #curavia30",
  "sources": [
    "Up to two attendants per patient: indianvisaonline.gov.in",
    "Family updates from the coordinator: Curavia service description"
  ],
  "share": "the family member who would go with you",
  "hook": "visual: family"
});
