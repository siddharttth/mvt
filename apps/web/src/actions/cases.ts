"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { getUser, requireRole } from "@/lib/auth";
import { saveFile } from "@/lib/storage";
import { DEPOSIT_PCT } from "@/lib/constants";

const enc = encodeURIComponent;

const caseSchema = z.object({
  patientName: z.string().min(2, "Enter the patient's name"),
  patientAge: z.coerce.number().int().min(0).max(120).optional(),
  country: z.string().min(1),
  specialty: z.string().min(1),
  condition: z.string().min(3, "Describe the condition in a few words"),
  description: z.string().min(20, "Tell us a little more (at least 20 characters)"),
  budgetUsd: z.coerce.number().int().min(0).optional(),
  urgency: z.enum(["ROUTINE", "SOON", "URGENT"]),
  attendants: z.coerce.number().int().min(0).max(6).default(1),
  consent: z.literal("on", { message: "Please consent to sharing your records with partner hospitals" }),
});

async function attachFiles(caseId: string, userId: string, files: FormDataEntryValue[]) {
  for (const f of files) {
    if (!(f instanceof File) || f.size === 0) continue;
    const storagePath = await saveFile(caseId, f);
    await db.document.create({ data: { caseId, uploadedById: userId, filename: f.name, storagePath, mime: f.type, size: f.size } });
  }
}

export async function createCase(fd: FormData) {
  const user = await requireRole("PATIENT");
  const raw = Object.fromEntries([...fd.entries()].filter(([, v]) => typeof v === "string" && v !== ""));
  const parsed = caseSchema.safeParse(raw);
  if (!parsed.success) redirect(`/app/new?error=${enc(parsed.error.issues[0].message)}`);
  const { consent, ...data } = parsed.data;
  void consent;
  const c = await db.case.create({ data: { ...data, patientId: user.id } });
  try {
    await attachFiles(c.id, user.id, fd.getAll("files"));
  } catch (e) {
    redirect(`/app/${c.id}?error=${enc((e as Error).message)}`);
  }
  redirect(`/app/${c.id}`);
}

async function ownCase(caseId: string) {
  const user = await requireRole("PATIENT");
  const c = await db.case.findFirst({ where: { id: caseId, patientId: user.id } });
  if (!c) redirect("/app");
  return { user, c };
}

export async function addDocuments(caseId: string, fd: FormData) {
  const { user } = await ownCase(caseId);
  try {
    await attachFiles(caseId, user.id, fd.getAll("files"));
  } catch (e) {
    redirect(`/app/${caseId}?error=${enc((e as Error).message)}`);
  }
  revalidatePath(`/app/${caseId}`);
}

export async function acceptQuote(caseId: string, quoteId: string) {
  const { c } = await ownCase(caseId);
  if (c.stage !== "QUOTES_READY") redirect(`/app/${caseId}`);
  const quote = await db.quote.findFirst({ where: { id: quoteId, request: { caseId } }, include: { request: { include: { hospital: true } } } });
  if (!quote) redirect(`/app/${caseId}`);
  const deposit = Math.round((quote.costMaxUsd * DEPOSIT_PCT) / 100);
  await db.$transaction([
    db.booking.create({ data: { caseId, quoteId, depositUsd: deposit, commissionPct: quote.request.hospital.commissionPct } }),
    db.case.update({ where: { id: caseId }, data: { stage: "BOOKED" } }),
  ]);
  redirect(`/app/${caseId}?tab=booking`);
}

// Prototype only: stands in for a real payment provider.
export async function payDeposit(caseId: string) {
  await ownCase(caseId);
  const b = await db.booking.findUnique({ where: { caseId } });
  if (!b || !b.agreementAcceptedAt) redirect(`/app/${caseId}?tab=booking&error=${enc("Accept the service agreement first")}`);
  await db.booking.update({ where: { caseId }, data: { depositStatus: "PAID" } });
  revalidatePath(`/app/${caseId}`);
}

export async function acceptAgreement(caseId: string) {
  await ownCase(caseId);
  await db.booking.update({ where: { caseId }, data: { agreementAcceptedAt: new Date() } });
  revalidatePath(`/app/${caseId}`);
}

export async function setTravelDates(caseId: string, fd: FormData) {
  await ownCase(caseId);
  const a = String(fd.get("arrivalDate") ?? "");
  const d = String(fd.get("departureDate") ?? "");
  await db.case.update({ where: { id: caseId }, data: { arrivalDate: a ? new Date(a) : null, departureDate: d ? new Date(d) : null } });
  revalidatePath(`/app/${caseId}`);
}

export async function submitReview(caseId: string, fd: FormData) {
  await ownCase(caseId);
  const rating = Math.min(5, Math.max(1, Number(fd.get("rating") ?? 5)));
  const body = String(fd.get("body") ?? "").slice(0, 2000);
  await db.review.upsert({ where: { caseId }, update: { rating, body }, create: { caseId, rating, body } });
  revalidatePath(`/app/${caseId}`);
}

// Shared by patient and coordinator chat.
export async function sendMessage(caseId: string, fd: FormData) {
  const user = await getUser();
  if (!user) redirect("/login");
  const allowed = user.role === "COORDINATOR" || (user.role === "PATIENT" && (await db.case.findFirst({ where: { id: caseId, patientId: user.id } })));
  if (!allowed) return;
  const body = String(fd.get("body") ?? "").trim().slice(0, 4000);
  if (!body) return;
  await db.message.create({ data: { caseId, senderId: user.id, body } });
  revalidatePath(`/app/${caseId}`);
  revalidatePath(`/console/${caseId}`);
}
