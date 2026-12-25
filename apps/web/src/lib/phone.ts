import { parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js/min";

/** Turns "+44 7700 900123" (or national digits plus a country) into "+447700900123", or null if it cannot be a phone number. */
export function normalizePhone(input: string, iso?: string): string | null {
  const p = parsePhoneNumberFromString(input.trim(), iso as CountryCode | undefined);
  return p && p.isPossible() ? p.number : null;
}

/** Stricter check used when someone registers. */
export function isValidPhone(national: string, iso: string): boolean {
  const p = parsePhoneNumberFromString(national.trim(), iso as CountryCode);
  return !!p && p.isValid();
}
