import Link from "next/link";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { Badge, Card, btn } from "@/components/ui";
import { stageLabel } from "@/lib/constants";
import { day } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function MyCases() {
  const user = await requireRole("PATIENT");
  const cases = await db.case.findMany({ where: { patientId: user.id }, orderBy: { createdAt: "desc" } });
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Hello, {user.name.split(" ")[0]}</h1>
          <p className="text-muted">Your cases and trips.</p>
        </div>
        <Link href="/app/new" className={btn}>New case</Link>
      </div>
      {cases.length === 0 ? (
        <Card className="text-center">
          <p className="font-display text-xl">No cases yet</p>
          <p className="mt-1 text-sm text-muted">Share your condition and reports to get quotes from partner hospitals.</p>
          <Link href="/app/new" className={`${btn} mt-4`}>Start your first case</Link>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {cases.map((c) => (
            <Link key={c.id} href={`/app/${c.id}`}>
              <Card className="transition hover:border-brand">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-semibold">{c.condition}</h2>
                    <p className="text-sm text-muted">{c.patientName} · {c.specialty}</p>
                  </div>
                  <Badge t="saffron">{stageLabel(c.stage)}</Badge>
                </div>
                <p className="mt-4 text-xs text-muted">Opened {day(c.createdAt)}</p>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
