import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getUser } from "@/lib/auth";
import { readStored } from "@/lib/storage";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getUser();
  if (!user) return new NextResponse("Unauthorized", { status: 401 });
  const { id } = await params;
  const doc = await db.document.findUnique({ where: { id }, include: { case: { include: { requests: true } } } });
  if (!doc) return new NextResponse("Not found", { status: 404 });
  const ok =
    user.role === "COORDINATOR" ||
    (user.role === "PATIENT" && doc.case.patientId === user.id) ||
    (user.role === "HOSPITAL" && doc.case.requests.some((r) => r.hospitalId === user.hospitalId));
  if (!ok) return new NextResponse("Forbidden", { status: 403 });
  const data = await readStored(doc.storagePath);
  return new NextResponse(new Uint8Array(data), {
    headers: {
      "Content-Type": doc.mime,
      "Content-Disposition": `inline; filename="${encodeURIComponent(doc.filename)}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
