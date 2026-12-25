import type { PrismaClient } from "@prisma/client";
import { PARTNER_DOCTORS, PARTNER_HOSPITALS } from "./partners-data";

/**
 * Creates or updates the partner hospitals and replaces their doctor lists, matching hospitals by name.
 * Safe to run again and again: it never creates duplicates and never touches cases, quotes or users.
 * Returns each hospital's id by its key.
 */
export async function loadPartners(db: PrismaClient): Promise<Record<string, string>> {
  const ids: Record<string, string> = {};
  for (const { key, photoUrl, ...rest } of PARTNER_HOSPITALS) {
    const h = { ...rest, photoUrl: photoUrl ?? "" };
    const existing = await db.hospital.findFirst({ where: { name: h.name } });
    const row = existing
      ? await db.hospital.update({ where: { id: existing.id }, data: h })
      : await db.hospital.create({ data: h });
    ids[key] = row.id;
    await db.doctor.deleteMany({ where: { hospitalId: row.id } });
    await db.doctor.createMany({
      data: PARTNER_DOCTORS.filter((d) => d.hospital === key).map((d) => ({ name: d.name, designation: d.designation, specialty: d.specialty, expertise: d.expertise, photoUrl: d.photoUrl ?? "", hospitalId: row.id })),
    });
  }
  return ids;
}
