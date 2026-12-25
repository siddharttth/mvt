import Image from "next/image";
import Link from "next/link";
import { getUser, homeFor } from "@/lib/auth";
import { HOSPITALS_ARE_REAL } from "@/lib/site";
import { db } from "@/lib/db";
import HospitalDirectory, { type PublicHospital } from "@/components/hospitals/HospitalDirectory";
import SiteFooter from "@/components/seo/SiteFooter";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Partner hospitals",
  description: "Hospitals in India we work with, and their doctors. Share your case and a coordinator suggests the right ones for you.",
  alternates: { canonical: "/hospitals" },
  robots: { index: HOSPITALS_ARE_REAL },
};

const MATCHING_PRINCIPLES = [
  {
    title: "Matched to your case",
    detail: "Your coordinator suggests two or three hospitals that treat your condition, and your reports go only where you agree.",
  },
  {
    title: "Every quote uses the same clear breakdown",
    detail: "Doctor opinion, procedure approach, expected hospital days, inclusions and exclusions sit side by side before you commit.",
  },
  {
    title: "One coordinator stays with you in India",
    detail: "From your pre-flight video consult to airport pickup, hotel nearby, hospital admission and your flight home.",
  },
] as const;

export default async function Hospitals() {
  const [rows, user] = await Promise.all([
    db.hospital.findMany({
      orderBy: { name: "asc" },
      select: {
        id: true, name: true, city: true, state: true, description: true, accreditations: true, specialties: true, beds: true, photoUrl: true,
        doctors: { select: { name: true, expertise: true } },
      },
    }),
    getUser(),
  ]);
  // The browser gets a doctor count and a lowercase search string, not the doctors themselves.
  const hospitals: PublicHospital[] = rows.map(({ doctors, ...h }) => ({
    ...h,
    doctorCount: doctors.length,
    doctorText: doctors.flatMap((d) => [d.name, ...d.expertise]).join(" ").toLowerCase(),
  }));

  const cities = Array.from(new Set(hospitals.map((h) => h.city)));
  const accreditations = Array.from(new Set(hospitals.flatMap((h) => h.accreditations)));
  const doctorTotal = hospitals.reduce((n, h) => n + h.doctorCount, 0);

  return (
    <div className="lp min-h-dvh bg-lime text-navy">
      {/* Same header as landing and auth pages */}
      <header className="relative z-20 mx-auto flex max-w-[1560px] items-center justify-between px-6 py-4 md:px-14 md:py-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Image src="/logo/logo-curavia-mark.png" alt="" width={205} height={179} style={{ width: "auto", height: 42 }} priority />
          <span className="font-display text-3xl tracking-tight">Curavia</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-semibold">
          <Link href="/#journey" className="hidden text-navy/70 hover:text-navy sm:block">How it works</Link>
          <Link href="/treatments" className="hidden text-navy/70 hover:text-navy sm:block">Treatments</Link>
          <Link href="/hospitals" className="hidden text-navy sm:block" aria-current="page">Hospitals</Link>
          {user ? (
            <Link href={homeFor(user.role)} className="lp-btn lp-btn-sm">Open dashboard</Link>
          ) : (
            <>
              <Link href="/login" className="text-navy/70 hover:text-navy">Sign in</Link>
              <span className="hidden sm:inline-flex">
                <Link href="/register" className="lp-btn lp-btn-sm">Start a case</Link>
              </span>
            </>
          )}
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-[1560px] px-6 pb-12 pt-8 md:px-14 md:pb-16 md:pt-14">
        <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-teal-deep">
          <span className="h-px w-10 bg-teal" /> Partner hospitals
        </p>
        <h1 className="mt-5 max-w-4xl text-[3.1rem] leading-[0.98] md:text-[5.8rem]">
          Hospitals we work with, <em>matched to your case.</em>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy/80 md:text-xl">
          Share your reports once. A coordinator suggests two or three hospitals that suit your case, and each replies with a doctor&rsquo;s opinion and an itemised price range.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-navy/20 pt-6 md:grid-cols-3 md:gap-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/55">Hospitals</p>
            <p className="mt-1 font-display text-4xl text-navy tabular-nums lg:text-5xl">{hospitals.length}</p>
            <p className="mt-1 text-sm text-navy/70">In {cities.join(", ")}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/55">Doctors listed</p>
            <p className="mt-1 font-display text-4xl text-navy tabular-nums lg:text-5xl">{doctorTotal}</p>
            <p className="mt-1 text-sm text-navy/70">With titles and areas of expertise</p>
          </div>
          {accreditations.length > 0 && (
            <div className="col-span-2 md:col-span-1">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/55">Accreditations held</p>
              <p className="mt-1 font-display text-3xl text-teal-deep lg:text-5xl">{accreditations.join(" · ")}</p>
              <p className="mt-1 text-sm text-navy/70">As reported by each hospital</p>
            </div>
          )}
        </div>
      </section>

      {/* Interactive hospital directory */}
      <main className="mx-auto max-w-[1560px] px-6 pb-24 md:px-14 md:pb-28">
        <HospitalDirectory hospitals={hospitals} />
      </main>

      {/* Dark navy section matching LiveBoard / Journey */}
      <section className="bg-navy text-lime">
        <div className="mx-auto grid max-w-[1560px] gap-12 px-6 py-24 md:grid-cols-5 md:gap-14 md:px-14 md:py-28">
          <div className="md:col-span-2">
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-lime">
              <span className="lp-live" /> How matching works
            </p>
            <h2 className="mt-4 text-5xl leading-[1.02] md:text-6xl">
              Two or three right fits, <em className="!text-lime">not twenty brochures.</em>
            </h2>
            <p className="mt-5 max-w-sm text-lg text-lime/85">
              Hospitals reply to your coordinator with a doctor&apos;s opinion and an itemised price range.
            </p>
          </div>

          <ul className="md:col-span-3">
            {MATCHING_PRINCIPLES.map((item) => (
              <li
                key={item.title}
                className="border-b border-lime/15 py-6 first:border-t"
              >
                <div>
                  <h3 className="text-2xl leading-snug text-lime md:text-3xl">{item.title}</h3>
                  <p className="mt-2 max-w-xl text-base leading-relaxed text-lime/80">{item.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-lime/15 bg-navy/50">
          <div className="mx-auto max-w-[1560px] px-6 py-12 text-center md:px-14 md:py-16">
            <h3 className="text-3xl text-lime md:text-4xl">
              Not sure which hospital fits? <em className="!text-lime">Let us match you.</em>
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-base text-lime/80">
              It is free to share your case. A coordinator reads your reports within a day and tells you what happens next.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <Link href="/register" className="lp-btn lp-btn-lg !bg-lime !text-navy hover:!bg-lime/90">Share your case</Link>
              <Link href="/login" className="text-base text-lime hover:underline">Sign in to your case</Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
