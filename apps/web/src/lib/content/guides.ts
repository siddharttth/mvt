import type { Page } from "./types";

export const GUIDES: Page[] = [
  {
    slug: "india-medical-visa", name: "India medical visa",
    factIcons: ["clock", "plane", "report"],
    steps: [
      { icon: "hospital", title: "Hospital letter", note: "From the hospital treating you" },
      { icon: "report", title: "Apply online", note: "4 to 120 days ahead" },
      { icon: "chat", title: "Get your e-visa", note: "Print a copy" },
      { icon: "plane", title: "Arrive in India", note: "60 days from arrival" },
    ],
    title: "India medical visa (e-Medical Visa): how to apply",
    description: "The India e-Medical Visa for US, UK and Canadian patients: validity, entries, attendants, documents and when to apply.",
    h1: "Your India medical visa.",
    intro: "Citizens of the US, UK and Canada can apply online for an e-Medical Visa. Rules and fees change, so always confirm on the Government of India's own site before you apply.",
    facts: [{ label: "Valid for", value: "60 days from first arrival" }, { label: "Entries", value: "Multiple" }, { label: "Apply", value: "4 to 120 days before arrival" }],
    sections: [
      { h: "What you usually need", kind: "checklist", list: ["A passport valid for at least six months, with blank pages", "A recent photograph and a scan of your passport photo page", "A letter from the hospital in India that will treat you"] },
      { h: "Family travelling with you", kind: "text", p: ["Up to two people can apply for an e-Medical Attendant Visa against one e-Medical Visa."] },
      { h: "Longer treatment", kind: "text", p: ["If your treatment may run past 60 days, such as some cancer care or a transplant, ask the Indian High Commission or consulate about a regular medical visa before you travel."] },
      { h: "Avoid lookalike websites", kind: "alert", p: ["Many sites imitate the official application and charge extra. The official one is indianvisaonline.gov.in."] },
    ],
    faqs: [
      { q: "Can I get treatment on a tourist visa?", a: "Do not plan treatment on a tourist visa. Apply for a medical visa, which is designed for it." },
      { q: "Does Curavia apply for the visa?", a: "No. You apply yourself. We tell you which hospital letter to ask for and when to apply." },
    ],
    sources: [{ label: "Government of India e-Visa portal", url: "https://indianvisaonline.gov.in/evisa/tvoa.html" }],
  },
  {
    slug: "is-surgery-in-india-safe", name: "Is surgery in India safe?",
    factIcons: ["shield", "home", "alert"],
    title: "Is surgery in India safe? What to check first",
    description: "The real risks of having surgery abroad, how to check an Indian hospital's accreditation, and when you should not travel.",
    h1: "Is surgery in India safe?",
    intro: "It can be, at a good hospital, for the right patient, with follow-up planned. No surgery is risk-free, and travel adds risks of its own. Here is how to judge it.",
    facts: [{ label: "Accreditation to check", value: "NABH or JCI" }, { label: "Plan before you go", value: "Follow-up at home" }, { label: "In an emergency", value: "Do not travel" }],
    sections: [
      { h: "Risks worth taking seriously", kind: "risks", list: ["Infection, including germs that resist common antibiotics", "Blood clots, especially with long flights after surgery", "Problems that appear after you are home and need local care", "Fewer legal options than at home if something goes wrong"] },
      { h: "Check the hospital", kind: "checklist", list: ["Accreditation by NABH (India) or JCI (international), checked on their own websites", "The surgeon's qualifications and how often they do your operation", "A written, itemised quote", "What happens, and who pays, if there is a complication"] },
      { h: "When not to travel", kind: "alert", p: ["Do not fly with an emergency such as chest pain, stroke symptoms or heavy bleeding. If your condition is unstable, or cannot wait, be treated where you are."] },
      { h: "Before you go", kind: "text", p: ["See your own doctor or a travel health clinic, arrange who will follow you up at home, check what your insurance will not cover, and take copies of your records."] },
    ],
    faqs: [{ q: "Who is responsible for my medical care?", a: "The hospital and doctors who treat you. Curavia arranges and coordinates your stay and does not provide medical care." }],
    sources: [
      { label: "US CDC Yellow Book: medical tourism", url: "https://www.cdc.gov/yellow-book/hcp/health-care-abroad/medical-tourism.html" },
      { label: "NABH: National Accreditation Board for Hospitals", url: "https://nabh.co/" },
      { label: "Joint Commission International", url: "https://www.jointcommissioninternational.org/" },
    ],
  },
  {
    slug: "cost-of-treatment-in-india", name: "What a treatment trip costs",
    title: "Cost of medical treatment in India: what to budget",
    description: "Indicative prices for common operations in India, plus the flights, hotel, visa and follow-up costs people forget.",
    h1: "What a treatment trip to India costs.",
    intro: "The operation is only part of the bill. Compare the whole trip with your real cost at home, including anything your insurance or public system would cover.",
    facts: [{ label: "Knee replacement", value: "$5,000–10,000" }, { label: "Heart bypass", value: "$6,000–12,000" }, { label: "IVF, one cycle", value: "$2,500–4,000" }],
    sections: [
      { h: "Add these to the hospital quote", kind: "chips", list: ["Return flights for you and anyone with you, with flexible dates", "Hotel before and after your hospital stay, and meals", "Visa fees", "Tests, medicines and physiotherapy not in the package", "A reserve for a longer stay or a complication", "Follow-up care at home"] },
      { h: "Reading a quote", kind: "text", p: ["Ask for it in writing and itemised: surgeon, theatre, implant, room nights, intensive care, medicines, and what is excluded. A very low headline price often leaves things out."] },
      { h: "Prices here are a guide only", kind: "alert", p: ["The ranges above cover the procedure, in US dollars. Your own quote depends on your reports, the hospital and the room you choose."] },
    ],
    faqs: [{ q: "Does sharing my case with Curavia cost anything?", a: "No. Creating an account and receiving hospital opinions is free. You pay for treatment." }],
    sources: [{ label: "Public medical-travel price guide (indicative, commercial source)", url: "https://www.medicaltourismcouncil.org/medical-tourism-india" }],
  },
];
