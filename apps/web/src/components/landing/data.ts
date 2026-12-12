export type LatLng = [number, number];

export const DELHI: LatLng = [28.61, 77.21];

// Partner-hospital cities shown as quiet dots on India.
export const HOSPITAL_CITIES: LatLng[] = [
  [28.46, 77.03], // Gurugram
  [19.07, 72.88], // Mumbai
  [18.52, 73.86], // Pune
  [13.08, 80.27], // Chennai
];

export type Compare = { procedure: string; home: string; homeLow: number; homeHigh: number; indiaLow: number; indiaHigh: number };

export type Story = {
  id: string;
  country: string;
  city: string;
  loc: LatLng;
  headline: string;
  line: string;
  compare?: Compare;
  stat?: { big: string; caption: string };
};

// Indicative price ranges gathered from public medical-travel price guides (USD, procedure only, before travel).
// Real numbers always come from the hospital quotes. Re-check before using in marketing.
export const STORIES: Story[] = [
  {
    id: "canada", country: "Canada", city: "Toronto", loc: [43.65, -79.38],
    headline: "Skip the queue.",
    line: "Waiting months for a specialist or a surgery date is common. Hospitals in India reply to your case within three days, and a coordinator books everything.",
    stat: { big: "48–72 h", caption: "to hear from two or three hospitals, with a quote each" },
  },
  {
    id: "usa", country: "United States", city: "New York", loc: [40.71, -74.0],
    headline: "Skip the five-figure bill.",
    line: "High deductibles, gaps in cover, or no insurance at all. Many Americans fly to accredited hospitals in India for the same operation.",
    compare: { procedure: "Knee replacement", home: "United States", homeLow: 30000, homeHigh: 50000, indiaLow: 5000, indiaHigh: 10000 },
  },
  {
    id: "uk", country: "United Kingdom", city: "London", loc: [51.51, -0.13],
    headline: "Skip the waiting list.",
    line: "When the wait is long and going private at home is expensive, India offers quick appointments and surgeons, many trained in the UK or US.",
    compare: { procedure: "Heart bypass", home: "United Kingdom", homeLow: 25000, homeHigh: 40000, indiaLow: 6000, indiaHigh: 12000 },
  },
];

export const CITIES = ["New York", "London", "Toronto", "Chicago", "Manchester", "Vancouver", "Houston", "Birmingham"];

export const HOME_CITY = { name: "London", loc: [51.51, -0.13] as LatLng };

export const ACTS = [
  { name: "Before you fly", roman: "I", blurb: "From your couch, in a few days." },
  { name: "In India", roman: "II", blurb: "Looked after from the moment you land." },
  { name: "Flying home", roman: "III", blurb: "And we do not disappear." },
];

export const JOURNEY = [
  { act: 0, when: "Day 1", title: "Share your case", text: "Tell us what is wrong and upload your reports. It takes about five minutes, and a coordinator reads it within a day." },
  { act: 0, when: "Within 3 days", title: "Compare real quotes", text: "Two or three hospitals send an opinion and a price range. You see them side by side, with nothing hidden." },
  { act: 0, when: "Before you decide", title: "Talk to your surgeon", text: "A video call with the doctor who would treat you. Ask anything, then decide in your own time." },
  { act: 1, when: "Day of arrival", title: "We meet you at the airport", text: "A driver with your name on a board, a local SIM in your hand, and a ride to your hotel." },
  { act: 1, when: "First evening", title: "Settle in", text: "A hotel five minutes from the hospital, and an interpreter if you need one." },
  { act: 1, when: "Treatment", title: "Someone is always with you", text: "Admission, surgery, daily updates. Your coordinator is at the hospital or one call away, and your family at home hears from us too." },
  { act: 1, when: "Recovery", title: "Heal, with a plan", text: "Physiotherapy and check-ups are booked. The surgeon signs you fit to fly." },
  { act: 2, when: "Day of departure", title: "Fly home", text: "We drop you to the airport and hand over your records, ready for your own doctor." },
  { act: 2, when: "After you land", title: "Follow-ups from your sofa", text: "Video check-ups with your Indian surgeon, shared with your doctor at home. We stay in touch until you are well." },
];

export const BOARD = [
  { time: "06:40", what: "Landed in Delhi", detail: "Driver Ravi is at Terminal 3 with your name", status: "Done" },
  { time: "08:15", what: "Hotel check-in", detail: "Ground-floor room, five minutes from the hospital", status: "Done" },
  { time: "09:00", what: "Pre-surgery tests", detail: "Interpreter joins you at the hospital", status: "On the way" },
  { time: "14:00", what: "Update sent to your family", detail: "Tests clear. Surgery planned for tomorrow", status: "Confirmed" },
  { time: "07:30", what: "Surgery", detail: "Your coordinator waits with your family", status: "Planned" },
  { time: "18:00", what: "Back in your room", detail: "Doctor's note shared in your chat", status: "Planned" },
];
