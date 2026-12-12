"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { createSession, destroySession, hashPassword, verifyPassword, homeFor } from "@/lib/auth";

const enc = encodeURIComponent;

export async function login(fd: FormData) {
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  const password = String(fd.get("password") ?? "");
  const user = await db.user.findUnique({ where: { email } });
  if (!user || !(await verifyPassword(password, user.passwordHash))) redirect(`/login?error=${enc("Wrong email or password")}`);
  await createSession(user.id);
  redirect(homeFor(user.role));
}

const registerSchema = z.object({
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password needs at least 8 characters"),
  country: z.string().min(1, "Choose your country"),
  phone: z.string().optional(),
});

export async function register(fd: FormData) {
  const parsed = registerSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) redirect(`/register?error=${enc(parsed.error.issues[0].message)}`);
  const d = parsed.data;
  const email = d.email.toLowerCase();
  if (await db.user.findUnique({ where: { email } })) redirect(`/register?error=${enc("That email is already registered")}`);
  const user = await db.user.create({
    data: { email, name: d.name, country: d.country, phone: d.phone || null, role: "PATIENT", passwordHash: await hashPassword(d.password) },
  });
  await createSession(user.id);
  redirect("/app");
}

export async function logout() {
  await destroySession();
  redirect("/");
}
