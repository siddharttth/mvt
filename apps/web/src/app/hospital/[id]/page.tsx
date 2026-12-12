import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { submitQuote } from "@/actions/hospital";
import { Card, ErrorBanner, Field, btn, input } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function Respond({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string }> }) {
  const user = await requireRole("HOSPITAL");
  const { id } = await params;
  const { error } = await searchParams;
  const r = await db.caseRequest.findFirst({
    where: { id, hospitalId: user.hospitalId ?? "" },
    include: { case: { include: { documents: true } }, quote: true },
  });
  if (!r) notFound();
  const c = r.case;
  const q = r.quote;
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold">{c.condition}</h1>
        <Card className="space-y-2 text-sm">
          <p className="text-muted">{c.specialty} · {c.patientAge ? `${c.patientAge} yrs · ` : ""}from {c.country}</p>
          <p className="whitespace-pre-wrap">{c.description}</p>
          <h2 className="pt-2 text-lg font-semibold">Reports</h2>
          <ul className="space-y-1">
            {c.documents.length === 0 && <li className="text-muted">No reports attached.</li>}
            {c.documents.map((d) => (
              <li key={d.id}><a className="text-brand hover:underline" target="_blank" href={`/api/files/${d.id}`}>{d.filename}</a></li>
            ))}
          </ul>
        </Card>
      </div>
      <Card className="h-fit space-y-4">
        <h2 className="text-xl font-semibold">{q ? "Update your reply" : "Your opinion and estimate"}</h2>
        <ErrorBanner msg={error} />
        <form action={submitQuote.bind(null, r.id)} className="space-y-3">
          <Field label="Consulting doctor"><input name="doctorName" required defaultValue={q?.doctorName} className={input} /></Field>
          <Field label="Preliminary opinion"><textarea name="opinion" rows={4} required defaultValue={q?.opinion} className={input} /></Field>
          <Field label="Proposed procedure"><input name="procedure" required defaultValue={q?.procedure} className={input} /></Field>
          <div className="grid grid-cols-3 gap-3">
            <Field label="Min (USD)"><input name="costMinUsd" type="number" min={1} required defaultValue={q?.costMinUsd} className={input} /></Field>
            <Field label="Max (USD)"><input name="costMaxUsd" type="number" min={1} required defaultValue={q?.costMaxUsd} className={input} /></Field>
            <Field label="Stay (days)"><input name="stayDays" type="number" min={1} required defaultValue={q?.stayDays} className={input} /></Field>
          </div>
          <Field label="Included in estimate"><input name="inclusions" required defaultValue={q?.inclusions} className={input} placeholder="Surgery, implant, room, meals…" /></Field>
          <Field label="Not included"><input name="exclusions" defaultValue={q?.exclusions} className={input} placeholder="Complications, extended ICU…" /></Field>
          <button className={btn}>{q ? "Update reply" : "Send reply"}</button>
        </form>
      </Card>
    </div>
  );
}
