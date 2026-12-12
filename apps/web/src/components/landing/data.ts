export type LatLng = [number, number];

export const DELHI: LatLng = [28.61, 77.21];

// Partner-hospital cities shown as quiet dots on India.
export const HOSPITAL_CITIES: LatLng[] = [
  [28.46, 77.03], // Gurugram
  [19.07, 72.88], // Mumbai
  [18.52, 73.86], // Pune
  [13.08, 80.27], // Chennai
];

export type Story = {
  id: string;
  country: string;
  city: string;
  loc: LatLng;
  hello: string;
  language: string;
  rtl?: boolean;
  patients: number | null; // medical arrivals to India in 2025 (from our research brief)
  line: string;
};

export const STORIES: Story[] = [
  {
    id: "kenya", country: "Kenya", city: "Nairobi", loc: [-1.29, 36.82], hello: "Karibu", language: "Swahili", patients: 9357,
    line: "We meet you at the airport with your name on a board, and a Swahili interpreter can be with you at the hospital.",
  },
  {
    id: "iraq", country: "Iraq", city: "Baghdad", loc: [33.31, 44.37], hello: "مرحباً", language: "Arabic", rtl: true, patients: 30989,
    line: "Families usually travel together. We book a hotel close to the hospital, so nobody is far from the ward.",
  },
  {
    id: "uzbekistan", country: "Uzbekistan", city: "Tashkent", loc: [41.3, 69.24], hello: "Xush kelibsiz", language: "Uzbek", patients: 13699,
    line: "You compare hospital quotes in your own time, then speak to the surgeon on a video call before you book anything.",
  },
  {
    id: "oman", country: "Oman", city: "Muscat", loc: [23.59, 58.41], hello: "أهلاً وسهلاً", language: "Arabic", rtl: true, patients: 9738,
    line: "One coordinator stays in touch with you and your family back home, with an update after every step.",
  },
  {
    id: "bangladesh", country: "Bangladesh", city: "Dhaka", loc: [23.81, 90.41], hello: "স্বাগতম", language: "Bengali", patients: 325127,
    line: "The shortest trip of all. More people come to India for treatment from Bangladesh than from any other country.",
  },
];

export const GREETINGS = ["Welcome", "Karibu", "مرحباً", "Xush kelibsiz", "স্বাগতম", "स्वागत है", "أهلاً وسهلاً"];

export const JOURNEY = [
  { when: "Before you fly", title: "Share your case", text: "Tell us what is wrong and upload your reports. It takes about five minutes." },
  { when: "Within 3 days", title: "Compare real quotes", text: "Two or three hospitals send an opinion and a price range. You see them side by side." },
  { when: "Before you decide", title: "Talk to your surgeon", text: "A video call with the doctor who would treat you. Ask anything." },
  { when: "Day 1", title: "We meet you at the airport", text: "A driver with your name on a board, a local SIM in your hand, a ride to the hotel." },
  { when: "Day 1", title: "Settle in", text: "A hotel five minutes from the hospital, and an interpreter if you need one." },
  { when: "Treatment", title: "Someone is always with you", text: "Admission, surgery, daily updates. Your coordinator is at the hospital or one call away." },
  { when: "Recovery", title: "Heal, with a plan", text: "Physiotherapy and check-ups are booked. The surgeon signs you fit to fly." },
  { when: "Day of departure", title: "Fly home", text: "We drop you to the airport and hand over your records for your doctor at home." },
];

export const BOARD = [
  { time: "06:40", what: "Landed in Delhi", detail: "Driver Ravi is at Terminal 3 with your name", status: "Done" },
  { time: "08:15", what: "Hotel check-in", detail: "Ground-floor room, five minutes from the hospital", status: "Done" },
  { time: "09:00", what: "Pre-surgery tests", detail: "Interpreter joins you at the hospital", status: "On the way" },
  { time: "14:00", what: "Update sent to your family", detail: "Tests clear. Surgery planned for tomorrow", status: "Confirmed" },
  { time: "07:30", what: "Surgery", detail: "Your coordinator waits with your family", status: "Planned" },
  { time: "18:00", what: "Back in your room", detail: "Doctor's note shared in your chat", status: "Planned" },
];
