import type { Section, Source } from "./types";

// What is particular to each country. Figures are dated and linked; refresh them when new releases appear.
export const COUNTRY_NOTES: Record<string, { sections: Section[]; sources: Source[] }> = {
  usa: {
    sections: [
      { h: "Comparing with care at home", p: ["Ask your US provider for a written self-pay or out-of-pocket estimate, then compare it with the whole trip to India: hospital, flights, hotel and follow-up. Check with your insurer whether anything done abroad, or any complication afterwards, is covered. Medicare generally does not pay for care outside the US."] },
    ],
    sources: [{ label: "Medicare: travel outside the US", url: "https://www.medicare.gov/coverage/travel-outside-the-u.s." }],
  },
  uk: {
    sections: [
      { h: "NHS waiting times", kind: "text", p: ["NHS England's figures for September 2026 show about 7.4 million cases waiting to start treatment, with 65.8% waiting 18 weeks or less against a standard of 92%. Ask your GP about your own likely wait and about choosing a different NHS provider before deciding to travel."] },
      { h: "Follow-up back home", p: ["Tell your GP before you go. Agree who will handle wound checks, medicines and physiotherapy, and bring home a full discharge summary."] },
    ],
    sources: [{ label: "NHS England referral to treatment statistics, September 2026", url: "https://www.england.nhs.uk/statistics/wp-content/uploads/sites/2/2026/11/Sep26-RTT-SPN-publication-PDF-391K-ojyW5x.pdf" }],
  },
  canada: {
    sections: [
      { h: "Canadian waiting times", p: ["The Fraser Institute's 2026 survey of physicians reports a median wait of 30.7 weeks from a family doctor's referral to treatment, and 53.6 weeks for orthopaedic surgery. Waits differ widely by province, so ask about yours."] },
      { h: "Cover and follow-up", p: ["Check what your provincial plan and any private insurance will and will not pay for, including complications after you return. Tell your family doctor before you travel."] },
    ],
    sources: [{ label: "Fraser Institute, Waiting Your Turn, 2026", url: "https://www.fraserinstitute.org/studies/waiting-your-turn-wait-times-for-health-care-in-canada-2026" }],
  },
};
