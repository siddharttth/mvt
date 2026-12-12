export const SPECIALTIES = ["Orthopedics", "Oncology", "Cardiology", "Neurology", "Fertility", "Gastroenterology", "Ophthalmology", "Other"];
export const COUNTRIES = ["Bangladesh", "Iraq", "Uzbekistan", "Somalia", "Turkmenistan", "Oman", "Kenya", "Nigeria", "Ethiopia", "Tanzania", "Other"];

export const STAGES = [
  ["SUBMITTED", "Submitted"],
  ["SCREENING", "Screening"],
  ["QUOTING", "Awaiting hospitals"],
  ["QUOTES_READY", "Quotes ready"],
  ["BOOKED", "Booked"],
  ["IN_INDIA", "In India"],
  ["RECOVERY", "Recovery"],
  ["COMPLETED", "Completed"],
] as const;
export const stageLabel = (s: string) => STAGES.find((x) => x[0] === s)?.[1] ?? s;
export const stageIndex = (s: string) => STAGES.findIndex((x) => x[0] === s);

export const TASK_TYPES = [
  ["AIRPORT_PICKUP", "Airport pickup"],
  ["CAB", "Cab"],
  ["HOTEL", "Hotel"],
  ["INTERPRETER", "Interpreter"],
  ["SIM", "Local SIM"],
  ["ADMISSION", "Hospital admission"],
  ["PROCEDURE", "Procedure"],
  ["FOLLOW_UP", "Follow-up visit"],
  ["AIRPORT_DROP", "Airport drop"],
  ["OTHER", "Other"],
] as const;
export const taskLabel = (t: string) => TASK_TYPES.find((x) => x[0] === t)?.[1] ?? t;

export const VENDOR_TYPES = ["DRIVER", "HOTEL", "INTERPRETER", "SIM", "OTHER"] as const;
export const URGENCY_LABEL = { ROUTINE: "Routine", SOON: "Within a month", URGENT: "Urgent" } as const;
export const DEPOSIT_PCT = 10;
