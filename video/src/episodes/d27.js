import { episode } from "./_kit.js";

// Day 27: Choose by name, not brochure
export default episode({
  "id": "d27",
  "day": 27,
  "slug": "choose-by-name",
  "audience": "west",
  "title": "Choose by name, not brochure",
  "scenes": [
    {
      "t": "statement",
      "lines": [
        "Choose your surgeon",
        "by *name*,",
        "not brochure."
      ],
      "dur": 2.8,
      "bg": "navy"
    },
    {
      "t": "list",
      "title": "For every doctor you see",
      "items": [
        "Name and title",
        "Specialty",
        "Areas of expertise",
        "Which hospital"
      ],
      "mode": "check",
      "bg": "lime",
      "step": 0.65,
      "foot": "Details come from each hospital's own listings."
    },
    {
      "t": "statement",
      "lines": [
        "Then talk to them",
        "by *video*",
        "before you decide."
      ],
      "dur": 3.0,
      "bg": "navy"
    }
  ],
  "next": "Share your case in 5 minutes",
  "cover": {
    "line": "Choose your surgeon by *name*",
    "sub": "Not by brochure."
  },
  "caption": "Choose your surgeon by name, not brochure. Every doctor on our hospitals page has a name and title, a specialty and areas of expertise.\n\nThen talk to them by video before you decide. Day 27 of 30.",
  "hashtags": "#choosingasurgeon #secondopinion #medicaltravel #healthcare #curavia30",
  "sources": [
    "Doctor listings and video call with the doctor: Curavia hospitals directory and journey"
  ],
  "share": "someone choosing a surgeon"
});
