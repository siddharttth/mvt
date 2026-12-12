"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";

const schema = z.object({
  doctorName: z.string().min(2),
  opinion: z.string().min(10, "Please add a clinical opinion"),
  procedure: z.string().min(2),
  costMinUsd: z.coerce.number().int().min(1),
  costMaxUsd: z.coerce.number().int().min(1),
  stayDays: z.coerce.number().int().min(1),
  inclusions: z.string().min(2),
  exclusions: z.string().default(""),
});

export async function submitQuote(requestId: string, fd: FormData) {
  const u = await requireRole("HOSPITAL");
  const req = await db.caseRequest.findFirst({ where: { id: requestId, hospitalId: u.hospitalId ?? "" } });
  if (!req) redirect("/hospital");
  const p = schema.safeParse(Object.fromEntries(fd));
  if (!p.success) redirect(`/hospital/${requestId}?error=${encodeURIComponent(p.error.issues[0].message)}`);
  if (p.data.costMaxUsd < p.data.costMinUsd) redirect(`/hospital/${requestId}?error=${encodeURIComponent("Max cost must be at least the min cost")}`);
  await db.quote.upsert({ where: { requestId }, update: p.data, create: { ...p.data, requestId } });
  await db.caseRequest.update({ where: { id: requestId }, data: { respondedAt: new Date() } });
  // If every hospital has answered, flag the case for the coordinator.
  const pending = await db.caseRequest.count({ where: { caseId: req.caseId, respondedAt: null } });
  if (pending === 0) await db.case.update({ where: { id: req.caseId }, data: { stage: "QUOTING" } });
  redirect("/hospital?sent=1");
}
