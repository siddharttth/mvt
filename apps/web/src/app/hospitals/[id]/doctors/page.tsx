import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AuthHeader from "@/components/auth/AuthHeader";
import Avatar from "@/components/hospitals/Avatar";
import SiteFooter from "@/components/seo/SiteFooter";
import { db } from "@/lib/db";
import { HOSPITALS_ARE_REAL } from "@/lib/site";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ id: string }> };

const find = (id: string) => db.hospital.findUnique({ where: { id }, select: { id: true, name: true, city: true, state: true, beds: true, accreditations: true, doctors: { orderBy: [{ specialty: "asc" }, { name: "asc" }], select: { id: true, name: true, designation: true, specialty: true, expertise: true, photoUrl: true } } } });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const h = await find((await params).id);
  if (!h) return {};
  return { title: `Doctors at ${h.name}`, description: `Specialists at ${h.name}, ${h.city}: titles and areas of expertise.`, robots: { index: HOSPITALS_ARE_REAL } };
}

export default async function Doctors({ params }: Props) {
  const h = await find((await params).id);
  if (!h) notFound();
  const groups = h.doctors.reduce<[string, typeof h.doctors][]>((acc, d) => { const g = acc.find(([s]) => s === d.specialty); if (g) g[1].push(d); else acc.push([d.specialty, [d]]); return acc; }, []);

  return (
    <div className="lp min-h-dvh bg-lime text-navy">
      <AuthHeader right={<Link href="/register" className="lp-link">Share your case</Link>} />
      <main className="mx-auto max-w-[1560px] px-4 pb-16 pt-4 sm:px-6 md:px-14">
        <nav aria-label="Breadcrumb" className="text-sm font-semibold text-teal-deep">
          <Link href="/" className="hover:underline">Home</Link> / <Link href="/hospitals" className="hover:underline">Hospitals</Link>
        </nav>
        <h1 className="mt-3 text-[2.6rem] leading-[1.02] md:text-[4rem]">{h.name}</h1>
        <p className="mt-3 text-lg text-navy/75">
          {h.city}, {h.state}{h.beds ? ` · ${h.beds} beds` : ""}{h.accreditations.length ? ` · ${h.accreditations.join(", ")}` : ""}
        </p>

        {groups.length === 0 ? (
          <div className="mt-10 rounded-3xl bg-[#fffdf6] p-8">
            <h2 className="text-3xl">Doctor profiles are coming soon.</h2>
            <p className="mt-2 max-w-xl text-navy/75">Share your case and your coordinator will tell you which specialist at {h.name} would review it.</p>
          </div>
        ) : (
          <div className="mt-10 space-y-10">
            {groups.map(([specialty, docs]) => (
              <section key={specialty}>
                <h2 className="text-3xl md:text-4xl">{specialty}</h2>
                <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {docs.map((d) => (
                    <li key={d.id} className="flex gap-4 rounded-3xl bg-[#fffdf6] p-5">
                      <Avatar name={d.name} photoUrl={d.photoUrl} size={64} />
                      <div className="min-w-0">
                        <h3 className="text-2xl leading-tight">{d.name}</h3>
                        <p className="text-sm font-semibold text-teal-deep">{d.designation}</p>
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {d.expertise.map((e) => <li key={e} className="rounded-full bg-[#d5e7e3] px-3 py-1 text-xs font-semibold text-navy">{e}</li>)}
                        </ul>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-[2rem] bg-navy p-6 text-[#fffdf6] sm:p-10">
          <p className="font-display text-3xl leading-tight">Not sure which doctor fits? Your coordinator matches you.</p>
          <Link href="/register" className="lp-btn lp-btn-lg max-sm:w-full">Share your case</Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
