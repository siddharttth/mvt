import Link from "next/link";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { Badge, Card } from "@/components/ui";
import { ago } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function Inbox({ searchParams }: { searchParams: Promise<{ sent?: string }> }) {
  const user = await requireRole("HOSPITAL");
  const { sent } = await searchParams;
  const requests = await db.caseRequest.findMany({
    where: { hospitalId: user.hospitalId ?? "" },
    include: { case: true, quote: true },
    orderBy: { sentAt: "desc" },
  });
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Case requests</h1>
        <p className="text-muted">Review the reports and reply with your clinical opinion and estimate. Patient identity is limited to what you need.</p>
      </div>
      {sent && <p className="rounded-lg bg-brand-soft px-3 py-2 text-sm text-brand-dark">Quote sent to the coordinator. Thank you.</p>}
      {requests.length === 0 && <Card className="text-sm text-muted">No requests yet.</Card>}
      <div className="space-y-3">
        {requests.map((r) => (
          <Link key={r.id} href={`/hospital/${r.id}`} className="block">
            <Card className="flex items-center justify-between transition hover:border-brand">
              <div>
                <h2 className="text-lg font-semibold">{r.case.condition}</h2>
                <p className="text-sm text-muted">{r.case.specialty} · {r.case.patientAge ? `${r.case.patientAge} yrs · ` : ""}{r.case.country} · received {ago(r.sentAt)}</p>
              </div>
              {r.quote ? <Badge t="brand">Replied</Badge> : <Badge t="saffron">Needs reply</Badge>}
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
