import { createCase } from "@/actions/cases";
import { COUNTRIES, SPECIALTIES } from "@/lib/constants";
import { Card, Field, input, btn, ErrorBanner } from "@/components/ui";
import { requireRole } from "@/lib/auth";

export default async function NewCase({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const user = await requireRole("PATIENT");
  const { error } = await searchParams;
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Tell us about the case</h1>
        <p className="text-muted">A coordinator reviews this before anything is sent to a hospital.</p>
      </div>
      <form action={createCase} className="space-y-6">
        <ErrorBanner msg={error} />
        <Card className="grid gap-4 sm:grid-cols-2">
          <Field label="Patient name"><input name="patientName" defaultValue={user.name} required className={input} /></Field>
          <Field label="Patient age"><input name="patientAge" type="number" min={0} max={120} className={input} /></Field>
          <Field label="Country">
            <select name="country" defaultValue={user.country ?? ""} className={input} required>
              {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Specialty">
            <select name="specialty" className={input}>{SPECIALTIES.map((s) => <option key={s}>{s}</option>)}</select>
          </Field>
          <div className="sm:col-span-2">
            <Field label="Condition or procedure needed" hint="e.g. Right knee replacement">
              <input name="condition" required className={input} />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="What has happened so far?" hint="Diagnosis, treatments tried, current medication, anything the surgeon should know.">
              <textarea name="description" rows={5} required className={input} />
            </Field>
          </div>
        </Card>
        <Card className="grid gap-4 sm:grid-cols-3">
          <Field label="Budget (USD)" hint="Optional"><input name="budgetUsd" type="number" min={0} className={input} /></Field>
          <Field label="How soon?">
            <select name="urgency" className={input}>
              <option value="ROUTINE">Routine</option>
              <option value="SOON">Within a month</option>
              <option value="URGENT">Urgent</option>
            </select>
          </Field>
          <Field label="Travelling with"><input name="attendants" type="number" min={0} max={6} defaultValue={1} className={input} /></Field>
        </Card>
        <Card className="space-y-3">
          <Field label="Medical reports" hint="MRI, X-ray, lab results, prescriptions. PDF, JPG, PNG or ZIP, up to 25 MB each.">
            <input name="files" type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.zip" className={input} />
          </Field>
          <label className="flex gap-2 text-sm">
            <input type="checkbox" name="consent" required className="mt-1" />
            <span>I consent to Curavia sharing these records with partner hospitals so they can give an opinion and quote.</span>
          </label>
        </Card>
        <button className={btn}>Submit case</button>
      </form>
    </div>
  );
}
