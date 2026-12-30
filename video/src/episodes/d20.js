import { episode } from "./_kit.js";

// Day 20: IVF in India: what the law says
export default episode({
  "id": "d20",
  "day": 20,
  "slug": "ivf-law",
  "audience": "africa",
  "title": "IVF in India: what the law says",
  "scenes": [
    {
      "t": "hero",
      "art": {
        "type": "treatment",
        "kind": "ivf"
      },
      "lines": [
        "IVF in India:",
        "*what the law says*",
        "for foreigners."
      ],
      "dur": 3.2,
      "bg": "lime"
    },
    {
      "t": "list",
      "title": "Know before you *plan*",
      "items": [
        "Use only a registered clinic (ART Act, 2021)",
        "The law sets age limits",
        "Surrogacy isn't available to foreign nationals",
        "Ask what's included: medicines can cost extra"
      ],
      "mode": "check",
      "bg": "lime",
      "step": 0.75,
      "foot": "Curavia IVF guide. Confirm your eligibility with the clinic.",
      "art": {
        "type": "treatment",
        "kind": "ivf"
      }
    },
    {
      "t": "mythFact",
      "myth": "One cycle guarantees a pregnancy.",
      "fact": "*No clinic can promise that.* Ask for live birth rates for your age.",
      "dur": 4.2,
      "bg": "navy",
      "source": "Curavia IVF guide."
    },
    {
      "t": "poll",
      "q": "Would you start IVF abroad?",
      "a": "Yes",
      "b": "Not sure",
      "dur": 2.8,
      "bg": "navy"
    }
  ],
  "next": "Meet the one person who looks after you",
  "cover": {
    "line": "IVF in India: *what the law says*",
    "sub": "For foreign patients."
  },
  "caption": "IVF in India for foreign patients: use only a registered clinic, the law sets age limits, surrogacy isn't available to foreign nationals, and medicines can cost extra. Confirm your own eligibility with the clinic.\n\nDay 20 of 30.",
  "hashtags": "#ivf #fertility #medicaltourism #infertility #curavia30",
  "sources": [
    "ART Act 2021, age limits, surrogacy not open to foreign nationals: Curavia IVF guide and legal summaries (clinic to confirm)"
  ],
  "share": "someone starting IVF",
  "hook": "myth"
});
