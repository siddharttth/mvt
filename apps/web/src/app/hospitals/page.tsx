import Image from "next/image";
import Link from "next/link";
import { getUser, homeFor } from "@/lib/auth";
import { HOSPITALS_ARE_REAL } from "@/lib/site";
import { db } from "@/lib/db";
import HospitalDirectory from "@/components/hospitals/HospitalDirectory";
import Reveal from "@/components/landing/Reveal";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Partner hospitals",
  description: "Accredited partner hospitals in India matched to your case by a dedicated coordinator.",
  alternates: { canonical: "/hospitals" },
  robots: { index: HOSPITALS_ARE_REAL },
};

const MATCHING_PRINCIPLES = [
  {
    num: "01",
    title: "Matched by procedure, not by who bids highest",
    detail: "Your coordinator sends your reports only to two or three hospitals whose surgical teams handle your exact condition every week.",
  },
  {
    num: "02",
    title: "Every quote uses the same clear breakdown",
    detail: "Doctor opinion, procedure approach, expected hospital days, inclusions and exclusions sit side by side before you commit.",
  },
  {
    num: "03",
    title: "One coordinator stays with you in India",
    detail: "From your pre-flight video consult to airport pickup, hotel nearby, hospital admission and your flight home.",
  },
] as const;

export default async function Hospitals() {
  const [hospitals, user] = await Promise.all([
    db.hospital.findMany({
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        city: true,
        state: true,
        description: true,
        accreditations: true,
        specialties: true,
        beds: true,
        photoUrl: true,
      },
    }),
    getUser(),
  ]);

  const cities = Array.from(new Set(hospitals.map((h) => h.city)));
  const accreditations = Array.from(new Set(hospitals.flatMap((h) => h.accreditations)));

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
          Accredited hospitals, <em>matched to your case.</em>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy/80 md:text-xl">
          You never have to cold-email hospitals or guess who is reputable. Share your reports once and a coordinator matches your case to two or three accredited centres for opinions and transparent quotes.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-navy/20 pt-6 md:grid-cols-3 md:gap-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/55">Partner centres</p>
            <p className="mt-1 font-display text-4xl text-navy lg:text-5xl tabular-nums">{hospitals.length}</p>
            <p className="mt-1 text-sm text-navy/70">Across {cities.join(", ")}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/55">Accreditations</p>
            <p className="mt-1 font-display text-3xl text-teal-deep lg:text-5xl">
              {accreditations.length > 0 ? accreditations.join(" · ") : "NABH"}
            </p>
            <p className="mt-1 text-sm text-navy/70">Hospital quality &amp; lab standards</p>
          </div>
          <div className="col-span-2 md:col-span-1">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/55">First opinions</p>
            <p className="mt-1 font-display text-4xl text-navy lg:text-5xl">48–72 h</p>
            <p className="mt-1 text-sm text-navy/70">Quotes from 2–3 matched hospitals</p>
          </div>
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
              Every hospital on this page replies directly to your coordinator with a surgeon&apos;s opinion and an itemised price range.
            </p>
          </div>

          <ul className="md:col-span-3">
            {MATCHING_PRINCIPLES.map((item) => (
              <li
                key={item.num}
                className="grid grid-cols-[3rem_1fr] items-baseline gap-x-4 border-b border-lime/15 py-6 first:border-t"
              >
                <span className="font-display text-2xl tabular-nums text-sky">{item.num}</span>
                <div>
                  <h3 className="text-2xl leading-snug text-lime md:text-3xl">{item.title}</h3>
                  <p className="mt-2 max-w-xl text-base leading-relaxed text-lime/80">{item.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-5xl px-6 py-28 text-center md:py-36">
        <Reveal>
          <h2 className="text-5xl leading-[1] md:text-7xl">
            Not sure which hospital fits? <em>Let us match you.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-lg text-navy/75">
            It is free to share your case. A coordinator reads your reports within a day and tells you what happens next.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
            <Link href="/register" className="lp-btn lp-btn-lg">Share your case</Link>
            <Link href="/login" className="lp-link text-base">Sign in to your case</Link>
          </div>
        </Reveal>
      </section>

      <footer className="border-t border-navy/15 px-5 py-8 text-center text-sm text-navy/60">
        Curavia arranges and coordinates your stay. It does not provide medical care; your treatment is given by the hospital. Demo hospital data in this prototype.
      </footer>
    </div>
  );
}
