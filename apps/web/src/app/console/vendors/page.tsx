import { db } from "@/lib/db";
import { addVendor } from "@/actions/console";
import { VENDOR_TYPES } from "@/lib/constants";
import { Badge, Card, Field, btn, input } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function Vendors() {
  const vendors = await db.vendor.findMany({ orderBy: [{ type: "asc" }, { name: "asc" }] });
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <div className="space-y-4 md:col-span-2">
        <h1 className="text-3xl font-semibold">Ground vendors</h1>
        <div className="space-y-2">
          {vendors.map((v) => (
            <Card key={v.id} className="flex items-center justify-between !py-3 text-sm">
              <div>
                <p className="font-semibold">{v.name}</p>
                <p className="text-muted">{v.phone}{v.notes ? ` · ${v.notes}` : ""}</p>
              </div>
              <Badge>{v.type.toLowerCase()}</Badge>
            </Card>
          ))}
        </div>
      </div>
      <Card className="h-fit space-y-3">
        <h2 className="text-lg font-semibold">Add vendor</h2>
        <form action={addVendor} className="space-y-3">
          <Field label="Name"><input name="name" required className={input} /></Field>
          <Field label="Phone"><input name="phone" required className={input} /></Field>
          <Field label="Type">
            <select name="type" className={input}>{VENDOR_TYPES.map((t) => <option key={t}>{t}</option>)}</select>
          </Field>
          <Field label="Notes"><input name="notes" className={input} placeholder="Languages, rates, area…" /></Field>
          <button className={btn}>Add</button>
        </form>
      </Card>
    </div>
  );
}
