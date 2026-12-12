"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { createSession, destroySession, hashPassword, verifyPassword, homeFor } from "@/lib/auth";
import { countryByIso } from "@/lib/countries";
import { isValidPhone, normalizePhone } from "@/lib/phone";
import parsePhoneNumberFromString, { type CountryCode } from "libphonenumber-js/min";

export type FormState = { error?: string } | null;

/** Signs in with an email OR a phone number (with country code) plus password. */
export async function login(_prev: FormState, fd: FormData): Promise<FormState> {
  const who = String(fd.get("who") ?? "").trim();
  const password = String(fd.get("password") ?? "");
  if (!who || !password) return { error: "Enter your email or phone number and your password" };

  let where: { email: string } | { phone: string };
  if (who.includes("@")) where = { email: who.toLowerCase() };
  else {
    const phone = normalizePhone(who);
    if (!phone) return { error: "Include your country code, like +44 7700 900123" };
    where = { phone };
  }
  const user = await db.user.findUnique({ where });
  if (!user || !(await verifyPassword(password, user.passwordHash))) return { error: "Wrong email, phone or password" };
  await createSession(user.id);
  redirect(homeFor(user.role));
}

const registerSchema = z.object({
  name: z.string().trim().min(2, "Enter your name"),
  email: z.string().trim().email("Enter a valid email"),
  password: z.string().min(8, "Password needs at least 8 characters"),
  iso: z.string().min(1, "Choose where you are flying from"),
  national: z.string().trim().min(4, "Enter your phone number"),
});

/** Name, country, phone, email and password are all required. */
export async function register(_prev: FormState, fd: FormData): Promise<FormState> {
  const parsed = registerSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const d = parsed.data;
  const country = countryByIso(d.iso);
  if (!country) return { error: "Choose where you are flying from" };
  if (!isValidPhone(d.national, d.iso)) return { error: "That phone number doesn't look right for " + country.name };
  const phone = parsePhoneNumberFromString(d.national, d.iso as CountryCode)!.number;
  const email = d.email.toLowerCase();

  if (await db.user.findUnique({ where: { email } })) return { error: "That email is already registered. Try signing in" };
  if (await db.user.findUnique({ where: { phone } })) return { error: "That phone number is already registered. Try signing in" };

  const user = await db.user.create({
    data: { email, name: d.name, country: country.name, phone, role: "PATIENT", passwordHash: await hashPassword(d.password) },
  });
  await createSession(user.id);
  redirect("/app");
}

export async function logout() {
  await destroySession();
  redirect("/");
}
