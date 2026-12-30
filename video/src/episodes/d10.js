import { episode } from "./_kit.js";

// Day 10: Scam-proof your medical trip
export default episode({
  "id": "d10",
  "day": 10,
  "slug": "scam-proof",
  "audience": "africa",
  "title": "Scam-proof your medical trip",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "shield",
        "variant": "warning"
      },
      "lines": [
        "Medical trip?",
        "*Scam-proof* it",
        "in 20 seconds."
      ],
      "dur": 3.2,
      "bg": "navy"
    },
    {
      "t": "list",
      "title": "Before you send *any* money",
      "items": [
        "Check the hospital's NABH or JCI status on their own site",
        "Get an itemised quote in writing",
        "Pay the hospital, not a person's account",
        "Never buy an organ: it's illegal. Walk away."
      ],
      "mode": "check",
      "bg": "lime",
      "step": 0.75,
      "foot": "Organ transplants in India are regulated by law; paying for an organ is illegal (Government of India).",
      "art": {
        "type": "shield",
        "variant": "warning"
      }
    },
    {
      "t": "statement",
      "lines": [
        "Not sure?",
        "*Share your case*",
        "and ask us."
      ],
      "dur": 2.6,
      "bg": "navy",
      "art": {
        "type": "phone"
      }
    },
    {
      "t": "poll",
      "q": "Have you seen a medical scam?",
      "a": "Yes",
      "b": "No",
      "dur": 2.8,
      "bg": "navy"
    }
  ],
  "next": "No flying for 10 days",
  "cover": {
    "line": "*Scam-proof* your medical trip",
    "sub": "4 things to check before you pay."
  },
  "caption": "4 checks before you send any money for a medical trip: verify accreditation on the accreditor's own site, get an itemised quote in writing, pay the hospital (not a person), and never pay for an organ.\n\nSave and share this. Day 10 of 30.",
  "hashtags": "#medicaltravel #safety #scamawareness #africa #curavia30",
  "sources": [
    "Organ transplant rules for foreigners: Government of India (NOTTO / MoHFW letter, 2024)",
    "Accreditation check advice: Curavia safety guide"
  ],
  "share": "someone planning a medical trip",
  "hook": "warning"
});
