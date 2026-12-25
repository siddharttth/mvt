// The coordinators work 9:00 to 19:00 India time. These helpers turn that into something a patient in another time zone understands.

export const COUNTRY_TZ: Record<string, string> = {
  US: "America/New_York", GB: "Europe/London", CA: "America/Toronto", AU: "Australia/Sydney", IE: "Europe/Dublin", DE: "Europe/Berlin",
  AE: "Asia/Dubai", OM: "Asia/Muscat", IQ: "Asia/Baghdad", YE: "Asia/Aden", UZ: "Asia/Tashkent", TM: "Asia/Ashgabat",
  BD: "Asia/Dhaka", NP: "Asia/Kathmandu", LK: "Asia/Colombo", MV: "Indian/Maldives",
  KE: "Africa/Nairobi", TZ: "Africa/Dar_es_Salaam", ET: "Africa/Addis_Ababa", SO: "Africa/Mogadishu", NG: "Africa/Lagos",
};

const IST = "Asia/Kolkata";
const fmt = (d: Date, tz: string) => d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: tz });
const day = (d: Date, tz: string) => d.toLocaleDateString("en-CA", { timeZone: tz });

/** Is the desk open right now, and when does it next open? */
export function deskStatus(now = new Date()) {
  const ist = new Date(now.getTime() + 330 * 60000);
  const open = ist.getUTCHours() >= 9 && ist.getUTCHours() < 19;
  const today9 = Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate(), 9, 0) - 330 * 60000;
  const next = new Date(today9 > now.getTime() ? today9 : today9 + 86400000);
  return { open, next, delhi: fmt(now, IST) };
}

/** One honest sentence about when the team will reply, for a patient in `iso`. */
export function deskLine(iso: string, now = new Date()) {
  const { open, next, delhi } = deskStatus(now);
  if (open) return `It's ${delhi} in India and our team is at their desks, so we'll be in touch very soon.`;
  const tz = COUNTRY_TZ[iso];
  if (!tz) return `It's ${delhi} in India right now. Our team starts at 9:00 AM there, and we'll reach out then.`;
  const when = fmt(next, tz);
  const sameDay = day(next, tz) === day(now, tz);
  const label = sameDay ? "" : day(next, tz) === day(new Date(now.getTime() + 86400000), tz) ? " tomorrow" : ` on ${next.toLocaleDateString("en-US", { weekday: "long", timeZone: tz })}`;
  return `It's ${delhi} in India right now. Our team starts at 9:00 AM there, so we'll reach out around ${when}${label}, your time.`;
}
