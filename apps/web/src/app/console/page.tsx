import Link from "next/link";
import { db } from "@/lib/db";
import { Badge } from "@/components/ui";
import { STAGES } from "@/lib/constants";
import { ago } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function Pipeline() {
  const cases = await db.case.findMany({
    orderBy: { updatedAt: "desc" },
    include: { coordinator: true, requests: true, issues: { where: { resolved: false } } },
  });
  const open = cases.filter((c) => c.issues.length).length;
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Case pipeline</h1>
          <p className="text-muted">{cases.length} cases · {open} with open issues</p>
        </div>
      </div>
      <div className="grid gap-3 overflow-x-auto pb-2" style={{ gridTemplateColumns: `repeat(${STAGES.length}, minmax(11rem, 1fr))` }}>
        {STAGES.map(([key, label]) => {
          const col = cases.filter((c) => c.stage === key);
          return (
            <div key={key} className="space-y-2 rounded-xl bg-[#ece7da]/60 p-2">
              <p className="px-1 pt-1 text-xs font-semibold uppercase tracking-wide text-muted">{label} · {col.length}</p>
              {col.map((c) => {
                const answered = c.requests.filter((r) => r.respondedAt).length;
                return (
                  <Link key={c.id} href={`/console/${c.id}`} className="block rounded-lg border border-line bg-card p-3 text-sm transition hover:border-brand">
                    <p className="font-semibold leading-tight">{c.condition}</p>
                    <p className="mt-0.5 text-xs text-muted">{c.patientName} · {c.country}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-1">
                      {c.urgency === "URGENT" && <Badge t="danger">Urgent</Badge>}
                      {c.issues.length > 0 && <Badge t="danger">{c.issues.length} issue</Badge>}
                      {c.requests.length > 0 && key === "QUOTING" && <Badge t="saffron">{answered}/{c.requests.length} replied</Badge>}
                    </div>
                    <p className="mt-2 text-xs text-muted">{c.coordinator?.name ?? "Unassigned"} · {ago(c.updatedAt)}</p>
                  </Link>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
