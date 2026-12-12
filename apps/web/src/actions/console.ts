"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import type { CaseStage, TaskStatus, TaskType, VendorType } from "@prisma/client";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";

const refresh = (id: string) => {
  revalidatePath(`/console/${id}`);
  revalidatePath(`/app/${id}`);
  revalidatePath("/console");
};

export async function claimCase(caseId: string) {
  const u = await requireRole("COORDINATOR");
  await db.case.update({
    where: { id: caseId },
    data: { coordinatorId: u.id, stage: "SCREENING" },
  });
  refresh(caseId);
}

export async function setStage(caseId: string, stage: CaseStage) {
  await requireRole("COORDINATOR");
  await db.case.update({ where: { id: caseId }, data: { stage } });
  refresh(caseId);
}

export async function sendToHospitals(caseId: string, fd: FormData) {
  const u = await requireRole("COORDINATOR");
  const ids = fd.getAll("hospitalId").map(String);
  if (!ids.length) return;
  await db.caseRequest.createMany({ data: ids.map((hospitalId) => ({ caseId, hospitalId })), skipDuplicates: true });
  await db.case.update({ where: { id: caseId }, data: { stage: "QUOTING", coordinatorId: u.id } });
  refresh(caseId);
}

export async function publishQuotes(caseId: string) {
  await requireRole("COORDINATOR");
  await db.case.update({ where: { id: caseId }, data: { stage: "QUOTES_READY" } });
  refresh(caseId);
}

export async function addNote(caseId: string, fd: FormData) {
  const u = await requireRole("COORDINATOR");
  const body = String(fd.get("body") ?? "").trim();
  if (!body) return;
  await db.caseNote.create({ data: { caseId, authorId: u.id, body } });
  refresh(caseId);
}

const taskSchema = z.object({
  type: z.string(),
  title: z.string().min(2),
  scheduledAt: z.string().min(1),
  vendorId: z.string().optional(),
  details: z.string().optional(),
});

export async function addTask(caseId: string, fd: FormData) {
  await requireRole("COORDINATOR");
  const p = taskSchema.safeParse(Object.fromEntries(fd));
  if (!p.success) return;
  const d = p.data;
  await db.tripTask.create({
    data: {
      caseId,
      type: d.type as TaskType,
      title: d.title,
      details: d.details || null,
      vendorId: d.vendorId || null,
      scheduledAt: new Date(d.scheduledAt),
    },
  });
  refresh(caseId);
}

export async function setTaskStatus(caseId: string, taskId: string, status: TaskStatus) {
  await requireRole("COORDINATOR");
  await db.tripTask.update({ where: { id: taskId }, data: { status } });
  refresh(caseId);
}

export async function deleteTask(caseId: string, taskId: string) {
  await requireRole("COORDINATOR");
  await db.tripTask.delete({ where: { id: taskId } });
  refresh(caseId);
}

export async function addIssue(caseId: string, fd: FormData) {
  await requireRole("COORDINATOR");
  const title = String(fd.get("title") ?? "").trim();
  if (!title) return;
  const severity = (["LOW", "MEDIUM", "HIGH"].includes(String(fd.get("severity"))) ? fd.get("severity") : "MEDIUM") as "LOW" | "MEDIUM" | "HIGH";
  await db.issue.create({ data: { caseId, title, severity } });
  refresh(caseId);
}

export async function resolveIssue(caseId: string, issueId: string) {
  await requireRole("COORDINATOR");
  await db.issue.update({ where: { id: issueId }, data: { resolved: true } });
  refresh(caseId);
}

export async function addVendor(fd: FormData) {
  await requireRole("COORDINATOR");
  const name = String(fd.get("name") ?? "").trim();
  const phone = String(fd.get("phone") ?? "").trim();
  if (!name || !phone) redirect("/console/vendors");
  await db.vendor.create({
    data: { name, phone, type: String(fd.get("type")) as VendorType, notes: String(fd.get("notes") ?? "") || null },
  });
  revalidatePath("/console/vendors");
}

export async function markCommission(caseId: string, status: string) {
  await requireRole("COORDINATOR");
  await db.booking.update({ where: { caseId }, data: { commissionStatus: status } });
  refresh(caseId);
}
