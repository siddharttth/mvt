import type { Page, Section, Source } from "./types";

// General information for patients, not medical advice. A doctor on the team should review these pages
// and be named on them. Price ranges are indicative and only appear where public price guides agree.

const CDC: Source = { label: "US CDC Yellow Book: medical tourism", url: "https://www.cdc.gov/yellow-book/hcp/health-care-abroad/medical-tourism.html" };
const NOTTO: Source = { label: "Government of India: information for foreign citizens seeking organ transplant", url: "https://notto.mohfw.gov.in/WriteReadData/Portal/News/850_1_D.O._letter_dated_19.06.2024_from_Secretary__MoHFW__GoI.pdf" };
const PRICES: Source = { label: "Public medical-travel price guide (indicative, commercial source)", url: "https://www.medicaltourismcouncil.org/medical-tourism-india" };

const ASK = (extra: string[] = []): Section => ({
  h: "Questions to ask every hospital",
  list: [
    "What exactly is included in the price, and what is charged extra?",
    "Who will operate, and how many of these procedures do they do each year?",
    "Is the hospital accredited by NABH or JCI?",
    "What happens to the price and my stay if there is a complication?",
    ...extra,
    "What follow-up will I need at home, and what will you send my own doctor?",
  ],
});

export const TREATMENTS: Page[] = [
  {
    slug: "knee-replacement", name: "Knee replacement",
    title: "Knee replacement in India: cost, stay and recovery",
    description: "What knee replacement in India costs for foreign patients, how long to stay, which reports to send, and when you can fly home.",
    h1: "Knee replacement in India.",
    intro: "A knee replacement resurfaces a joint worn down by arthritis or injury. It is usually considered when pain limits daily life and physiotherapy, medicines and injections no longer help.",
    facts: [{ label: "Indicative price, one knee", value: "$5,000–10,000" }, { label: "Plan to be in India", value: "About 2–3 weeks" }, { label: "Procedure only", value: "Flights and hotel extra" }],
    sections: [
      { h: "What changes the price", list: ["Total or partial replacement", "One knee or both", "Implant brand and material", "Robotic or conventional technique", "Room type, and conditions such as diabetes or heart disease"] },
      { h: "Reports to send", list: ["Recent standing X-rays of the knee", "MRI, if you have had one", "Your medicines and other health conditions", "Height and weight, and recent blood sugar results if you are diabetic"] },
      { h: "A typical stay", p: ["Patients usually have tests on arrival, then surgery within a day or two. You are normally helped to stand and walk early, stay in hospital for a few nights, and continue physiotherapy from a nearby hotel until the surgeon says you are fit to travel.", "Long flights after joint surgery raise the risk of blood clots. Your surgeon decides your flight date and how to protect you on the way."] },
      ASK(["Which implant will you use, and will I get its details in writing?"]),
    ],
    faqs: [
      { q: "Can I have both knees done in one trip?", a: "Some patients do, together or a few days apart. It is a bigger operation with a longer recovery, and your age and health decide whether it is sensible." },
      { q: "Do I need someone with me?", a: "It helps a great deal for the first two weeks. A family member can apply for a medical attendant visa." },
    ],
    sources: [PRICES, CDC],
  },
  {
    slug: "hip-replacement", name: "Hip replacement",
    title: "Hip replacement in India: cost, stay and recovery",
    description: "Indicative hip replacement cost in India, how long to stay, the reports hospitals need, and questions to ask before you travel.",
    h1: "Hip replacement in India.",
    intro: "A hip replacement swaps a damaged ball-and-socket joint for an implant. Common reasons are arthritis, avascular necrosis and some fractures.",
    facts: [{ label: "Indicative price, one hip", value: "$5,500–9,000" }, { label: "Plan to be in India", value: "About 2–3 weeks" }, { label: "Procedure only", value: "Flights and hotel extra" }],
    sections: [
      { h: "What changes the price", list: ["Total or partial replacement", "Implant bearing materials", "Robotic assistance", "Whether this is a first operation or a revision"] },
      { h: "Reports to send", list: ["Recent X-rays of the pelvis and hip", "MRI or CT, if you have them", "Operation notes, if the hip has been operated on before", "Your medicines and other health conditions"] },
      { h: "A typical stay", p: ["Surgery usually follows a day or two of tests. You start walking with support early, spend a few nights in hospital, then continue physiotherapy from a hotel until you are cleared to fly."] },
      ASK(["What precautions will I need on the flight and for the first six weeks?"]),
    ],
    faqs: [{ q: "Is revision hip surgery possible?", a: "Many large hospitals do revisions. They need your earlier operation notes and implant details before they can give an opinion or a price." }],
    sources: [PRICES, CDC],
  },
  {
    slug: "spine-surgery", name: "Spine surgery",
    title: "Spine surgery in India for international patients",
    description: "Disc, decompression and fusion surgery in India: the reports to send, how long to stay, and why a second opinion matters.",
    h1: "Spine surgery in India.",
    intro: "Spine surgery covers disc removal (discectomy), decompression for a narrowed canal, and fusion. Many back problems improve without surgery, so a careful opinion comes first.",
    facts: [{ label: "Price", value: "Quoted from your scans" }, { label: "Plan to be in India", value: "About 1–3 weeks" }, { label: "Key report", value: "A recent MRI" }],
    sections: [
      { h: "Reports to send", list: ["A recent MRI of the affected part of the spine (images, not only the written report)", "X-rays or CT, if you have them", "What you have already tried: physiotherapy, medicines, injections", "Any numbness, weakness, or bladder and bowel symptoms"] },
      { h: "When not to wait", p: ["Sudden weakness in the legs, numbness around the groin, or loss of bladder or bowel control can be an emergency. Go to a hospital where you are immediately; do not plan international travel first."] },
      ASK(["Is surgery the right step now, or should something else be tried first?"]),
    ],
    faqs: [{ q: "Is a long flight safe after spine surgery?", a: "It depends on the operation. Your surgeon sets the date you can fly and tells you how to sit, move and protect against clots." }],
    sources: [CDC],
  },
  {
    slug: "heart-bypass", name: "Heart bypass surgery",
    title: "Heart bypass surgery in India: cost and stay",
    description: "Indicative heart bypass (CABG) cost in India, the tests hospitals need, how long to stay, and safety before long flights.",
    h1: "Heart bypass surgery in India.",
    intro: "Coronary artery bypass grafting (CABG) creates a new route for blood around blocked heart arteries. A cardiologist and surgeon decide whether it, a stent, or medicines suit you best.",
    facts: [{ label: "Indicative price", value: "$6,000–12,000" }, { label: "Plan to be in India", value: "About 3–4 weeks" }, { label: "Procedure only", value: "Flights and hotel extra" }],
    sections: [
      { h: "Reports to send", list: ["Coronary angiogram report and images", "Echocardiogram and ECG", "Recent blood tests, including kidney function", "Your medicines, especially blood thinners"] },
      { h: "Before you book a flight", p: ["Chest pain at rest, fainting or worsening breathlessness need emergency care where you are. Get your own doctor's view on whether it is safe for you to fly at all.", "The US CDC advises against flying for 10 days after chest or abdominal surgery. Your surgeon may ask you to wait longer."] },
      ASK(["Is a stent an option for me, and why or why not?"]),
    ],
    faqs: [{ q: "Should someone travel with me?", a: "Yes. After heart surgery you should not handle bags or travel alone. A family member can apply for a medical attendant visa." }],
    sources: [PRICES, CDC],
  },
  {
    slug: "heart-valve-replacement", name: "Heart valve surgery",
    title: "Heart valve replacement in India: cost and options",
    description: "Heart valve repair and replacement in India: indicative cost, mechanical or tissue valves, tests to send and how long to stay.",
    h1: "Heart valve surgery in India.",
    intro: "A damaged heart valve can sometimes be repaired, and otherwise replaced by open surgery or, for some patients, through a catheter.",
    facts: [{ label: "Indicative price, surgery", value: "$5,000–12,000" }, { label: "Plan to be in India", value: "About 3–4 weeks" }, { label: "Catheter (TAVI/TAVR)", value: "Considerably more" }],
    sections: [
      { h: "Mechanical or tissue valve", p: ["Mechanical valves last a long time but need blood-thinning medicine and regular blood tests for life. Tissue valves usually avoid lifelong warfarin but wear out sooner. Talk this through with your surgeon and your doctor at home before choosing."] },
      { h: "Reports to send", list: ["A recent echocardiogram", "ECG and, if done, angiogram", "Your medicines and other conditions"] },
      ASK(["Who at home will manage my blood thinners after I return?"]),
    ],
    faqs: [{ q: "How soon can I fly home?", a: "Not before your surgeon clears you. The US CDC advises against flying for 10 days after chest surgery." }],
    sources: [PRICES, CDC],
  },
  {
    slug: "cancer-treatment", name: "Cancer treatment",
    title: "Cancer treatment in India for international patients",
    description: "Getting a cancer second opinion and treatment in India: what to send, how long it takes, and what to check before travelling.",
    h1: "Cancer treatment in India.",
    intro: "Cancer care usually combines surgery, chemotherapy, radiotherapy or newer drug treatments, over weeks or months. A written second opinion is often the best first step, and you can get one before you travel.",
    facts: [{ label: "Price", value: "Depends on the plan" }, { label: "Time in India", value: "Weeks to months" }, { label: "Good first step", value: "A second opinion" }],
    sections: [
      { h: "Reports to send", list: ["Biopsy or pathology report (hospitals may ask for slides or blocks)", "PET-CT, CT or MRI scans", "Treatment you have already had, with dates", "Blood test results and current medicines"] },
      { h: "Do not delay treatment to travel", p: ["Ask your own cancer doctor how quickly treatment needs to start and whether travelling fits that. Some treatments continue for months and are better started where you can finish them."] },
      ASK(["What is the full plan, how long does each part take, and which parts could be done at home?"]),
    ],
    faqs: [{ q: "Can I get an opinion without travelling?", a: "Yes. Share your reports and hospitals reply with an opinion and an estimate. You can also ask to speak to the doctor by video before deciding." }],
    sources: [CDC],
  },
  {
    slug: "ivf", name: "IVF and fertility treatment",
    title: "IVF in India for foreigners: cost, rules and timing",
    description: "IVF in India for international patients: indicative cost per cycle, the 2021 law, how long to stay and why surrogacy is not available.",
    h1: "IVF in India for foreign patients.",
    intro: "Fertility clinics in India are regulated under the Assisted Reproductive Technology (Regulation) Act, 2021. Use only a registered clinic, and confirm your own eligibility with it before booking travel.",
    facts: [{ label: "Indicative price, one cycle", value: "$2,500–4,000" }, { label: "Plan to be in India", value: "About 2–3 weeks" }, { label: "Often extra", value: "Medicines" }],
    sections: [
      { h: "What to know before you plan", list: ["The law sets age limits for the people being treated", "Commercial surrogacy is not available to foreign nationals", "Ask whether medicines, genetic testing and embryo freezing are in the price", "One cycle does not guarantee a pregnancy; ask for the clinic's live birth rate for your age"] },
      { h: "Reports to send", list: ["Hormone tests such as AMH", "Ultrasound reports", "Semen analysis", "Notes from any earlier cycles"] },
      ASK(["Is your clinic registered under the ART Act, and may I see the registration?"]),
    ],
    faqs: [{ q: "Can foreigners have surrogacy in India?", a: "No. The 2021 surrogacy law does not open surrogacy to foreign nationals." }],
    sources: [PRICES, { label: "Overview of IVF rules for foreign patients (commercial legal guide)", url: "https://www.infertilitylegalsolutions.com/blog/ivf-legal-process-india-for-foreign-nationals" }],
  },
  {
    slug: "weight-loss-surgery", name: "Weight loss surgery",
    title: "Weight loss (bariatric) surgery in India",
    description: "Gastric sleeve and bypass surgery in India for international patients: eligibility, reports, stay, and follow-up you must arrange.",
    h1: "Weight loss surgery in India.",
    intro: "Bariatric surgery, such as a gastric sleeve or bypass, is a treatment for serious obesity and related conditions. It needs preparation beforehand and follow-up for life.",
    facts: [{ label: "Price", value: "Quoted from your case" }, { label: "Plan to be in India", value: "About 2 weeks" }, { label: "Follow-up", value: "For life" }],
    sections: [
      { h: "Reports to send", list: ["Height, weight and BMI", "Conditions such as diabetes, high blood pressure or sleep apnoea", "Diets, programmes or medicines you have tried", "Recent blood tests"] },
      { h: "Plan the follow-up first", p: ["You will need dietary advice, vitamin supplements and regular blood tests after you return. Agree with a doctor at home who will look after this before you travel."] },
      ASK(["Which operation do you recommend for me, and what are the alternatives?"]),
    ],
    faqs: [{ q: "How soon can I fly after surgery?", a: "Your surgeon decides. The US CDC advises against flying for 10 days after abdominal surgery." }],
    sources: [CDC],
  },
  {
    slug: "cataract-surgery", name: "Cataract surgery",
    title: "Cataract surgery in India for visitors from abroad",
    description: "Cataract surgery in India: what to expect, lens choices, how long to stay, and when travelling for it is not worth it.",
    h1: "Cataract surgery in India.",
    intro: "Cataract surgery replaces the eye's cloudy lens with a clear artificial one. It is short, usually a day procedure, and the two eyes are often done on different days.",
    facts: [{ label: "Price", value: "Depends on the lens" }, { label: "Plan to be in India", value: "About 1 week or more" }, { label: "Stay in hospital", value: "Usually none" }],
    sections: [
      { h: "Is it worth travelling?", p: ["For a single cataract, flights and a hotel can cost more than you save. It makes more sense if you are already visiting India, have no cover at home, or are combining it with other treatment."] },
      { h: "What to send", list: ["A recent eye examination report", "Other eye conditions, such as glaucoma or diabetic eye disease", "Earlier eye surgery, including laser vision correction"] },
      ASK(["Which lens do you recommend, and what will I still need glasses for?"]),
    ],
    faqs: [{ q: "Can both eyes be done in one visit?", a: "Often yes, a few days apart, if the first eye is settling well. Allow time in your plans." }],
    sources: [CDC],
  },
  {
    slug: "organ-transplant", name: "Kidney and liver transplant",
    title: "Kidney and liver transplant in India: rules for foreigners",
    description: "How organ transplant works in India for foreign patients: the donor must be a near relative, approvals, visas and time needed.",
    h1: "Transplants in India for foreign patients.",
    intro: "India strictly regulates transplants under the Transplantation of Human Organs and Tissues Act, 1994. Buying an organ is illegal, and foreign patients need official approval.",
    facts: [{ label: "Living donor", value: "A near relative" }, { label: "Approval", value: "Required in advance" }, { label: "Plan to be in India", value: "Months, not weeks" }],
    sections: [
      { h: "The rules that matter", list: ["A foreign donor or recipient needs prior approval from an Authorisation Committee", "An Indian living donor can give to a foreigner only if they are a near relative, such as a spouse, parent, child, sibling, grandparent or grandchild", "Donors must be at least 18", "Patient and donor both travel on medical visas"] },
      { h: "Reports to send", list: ["Your diagnosis and recent kidney or liver tests", "Dialysis history, if any", "The proposed donor's relationship to you, blood group and health"] },
      { h: "Be wary", p: ["Anyone offering to arrange a donor for payment is breaking the law and putting you at serious risk. Walk away."] },
    ],
    faqs: [{ q: "Can a friend be my donor?", a: "Do not plan on it. For foreign patients the law is built around near relatives, and every case needs approval. Ask the hospital before anyone books travel." }],
    sources: [NOTTO, CDC],
  },
];
