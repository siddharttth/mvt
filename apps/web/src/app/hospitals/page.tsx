import Link from "next/link";
import { HOSPITALS_ARE_REAL } from "@/lib/site";
import { db } from "@/lib/db";
import { Badge, Logo, Card } from "@/components/ui";

export const dynamic = "force-dynamic";
export const metadata = { title: "Partner hospitals", alternates: { canonical: "/hospitals" }, robots: { index: HOSPITALS_ARE_REAL } };

export default async function Hospitals() {
  const hospitals = await db.hospital.findMany({ orderBy: { name: "asc" } });
  return (
    <div className="mx-auto max-w-6xl px-4 py-5">
      <header className="flex items-center justify-between">
        <Logo />
        <Link href="/register" className="text-sm font-medium text-brand">Start a case</Link>
      </header>
      <h1 className="mt-10 text-4xl font-semibold">Partner hospitals</h1>
      <p className="mt-2 max-w-xl text-muted">Accredited hospitals we send cases to. Demo data in this prototype.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {hospitals.map((h) => (
          <Card key={h.id}>
            <h2 className="text-2xl font-semibold">{h.name}</h2>
            <p className="text-sm text-muted">{h.city}, {h.state}{h.beds ? ` · ${h.beds} beds` : ""}</p>
            <p className="mt-3 text-sm">{h.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {h.accreditations.map((a) => <Badge key={a} t="brand">{a}</Badge>)}
              {h.specialties.map((s) => <Badge key={s}>{s}</Badge>)}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
