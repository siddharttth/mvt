import { episode } from "./_kit.js";

// Day 9: Is surgery abroad safe?
export default episode({
  "id": "d09",
  "day": 9,
  "slug": "safe-5-checks",
  "audience": "west",
  "title": "Is surgery abroad safe?",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "shield",
        "variant": "checks"
      },
      "lines": [
        "Is surgery abroad",
        "*safe*? 5 checks."
      ],
      "dur": 3.2,
      "bg": "lime"
    },
    {
      "t": "list",
      "title": "Check *all five*",
      "items": [
        "Accreditation: NABH or JCI, checked on their own sites",
        "A written, itemised quote",
        "The surgeon's experience with your operation",
        "Who pays if there's a complication",
        "A follow-up plan with a doctor at home"
      ],
      "mode": "number",
      "bg": "lime",
      "step": 0.72
    },
    {
      "t": "mythFact",
      "myth": "Accredited means guaranteed.",
      "fact": "No. *Accreditation doesn't guarantee a good outcome.* Ask questions anyway.",
      "dur": 4.4,
      "bg": "navy",
      "source": "US CDC Yellow Book, medical tourism."
    },
    {
      "t": "poll",
      "q": "Which check do you trust most?",
      "a": "Accreditation",
      "b": "A written quote",
      "dur": 2.8,
      "bg": "lime"
    }
  ],
  "next": "Scam-proof your medical trip",
  "cover": {
    "line": "Is surgery abroad *safe*?",
    "sub": "5 checks before you book."
  },
  "caption": "Is surgery abroad safe? It can be, at the right hospital, for the right patient, with follow-up planned. Here are 5 checks. Save this.\n\nAccreditation helps, but it doesn't guarantee an outcome (CDC). Day 9 of 30.",
  "hashtags": "#patientsafety #surgeryabroad #medicaltourism #nabh #curavia30",
  "sources": [
    "Risks, accreditation note: US CDC Yellow Book, medical tourism",
    "NABH, JCI: check on the accreditors' own sites"
  ],
  "share": "someone thinking about surgery abroad",
  "hook": "checklist shield"
});
