"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Image from "next/image";
import Avatar from "./Avatar";
import { localPhoto } from "@/lib/hospitals";

export type PublicHospital = {
  id: string;
  name: string;
  city: string;
  state: string;
  description: string;
  accreditations: string[];
  specialties: string[];
  beds: number | null;
  photoUrl: string;
  doctorCount: number;
  /** Lowercase doctor names and expertise, for search only. */
  doctorText: string;
};

// Patients search by treatment ("knee", "heart bypass", "ivf"); hospitals list clinical specialties.
// Bridge the two vocabularies so a treatment word also matches hospitals in the matching specialty.
const TREATMENT_SPECIALTIES: { terms: string[]; specialties: string[] }[] = [
  { terms: ["knee", "hip", "joint", "bone", "arthrit", "fracture", "orthop"], specialties: ["Orthopedics"] },
  { terms: ["spine", "back", "disc", "sciatica"], specialties: ["Orthopedics", "Neurology"] },
  { terms: ["heart", "bypass", "cabg", "valve", "cardiac", "stent", "angioplasty", "coronary"], specialties: ["Cardiology", "Cardiothoracic Surgery"] },
  { terms: ["cancer", "tumor", "tumour", "chemotherapy", "radiotherapy", "oncolog"], specialties: ["Oncology"] },
  { terms: ["ivf", "fertil", "infertility", "baby", "reproductive"], specialties: ["Fertility"] },
  { terms: ["weight loss", "bariatric", "gastric", "sleeve", "obes", "stomach"], specialties: ["Gastroenterology"] },
  { terms: ["cataract", "eye", "vision", "lasik"], specialties: ["Ophthalmology"] },
  { terms: ["kidney", "renal", "liver", "transplant", "dialysis"], specialties: ["Nephrology", "Hepatology"] },
];

export default function HospitalDirectory({ hospitals }: { hospitals: PublicHospital[] }) {
  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState("All");

  // Specialties implied by the treatments named in the search, e.g. "knee" -> Orthopedics.
  const implied = useMemo(() => {
    const q = query.trim().toLowerCase();
    const set = new Set<string>();
    if (!q) return set;
    for (const { terms, specialties } of TREATMENT_SPECIALTIES) if (terms.some((t) => q.includes(t))) for (const s of specialties) set.add(s);
    return set;
  }, [query]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return hospitals.filter((h) => {
      if (specialty !== "All" && !h.specialties.includes(specialty)) return false;
      if (!q) return true;
      return (
        h.name.toLowerCase().includes(q) || h.city.toLowerCase().includes(q) || h.state.toLowerCase().includes(q) ||
        h.description.toLowerCase().includes(q) || h.doctorText.includes(q) ||
        h.specialties.some((s) => s.toLowerCase().includes(q) || implied.has(s)) ||
        h.accreditations.some((a) => a.toLowerCase().includes(q))
      );
    });
  }, [hospitals, query, specialty, implied]);

  const reset = () => { setQuery(""); setSpecialty("All"); };
  const hasFilter = query.trim().length > 0 || specialty !== "All";

  return (
    <div>
      <div className="grid gap-6 border-t border-navy/20 pt-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-12">
        <div>
          <label htmlFor="hospital-search" className="lp-label">Search by treatment, doctor, hospital or city</label>
          <input id="hospital-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Knee replacement, heart, IVF, a doctor…" className="lp-input mt-1 !text-lg md:!text-xl" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-deep md:pb-2" aria-live="polite">
          Showing {filtered.length} of {hospitals.length} {hospitals.length === 1 ? "hospital" : "hospitals"}
          {hasFilter && <button type="button" onClick={reset} className="ml-4 underline underline-offset-4 hover:text-navy">Reset</button>}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 border-y border-navy/15 py-16 text-center">
          <p className="font-display text-3xl text-navy md:text-4xl">No hospital matches that search.</p>
          <p className="mt-3 text-base text-navy/70">Try a treatment such as “knee” or “heart”, or clear the search to see all {hospitals.length} hospitals.</p>
          <button type="button" onClick={reset} className="lp-link mt-6 text-base">Show all hospitals</button>
        </div>
      ) : (
        <ol className="mt-10 border-b border-navy/15">
          {filtered.map((h) => (
            <li key={h.id} className="grid gap-6 border-t border-navy/15 py-10 md:grid-cols-12 md:gap-10 md:py-12">
              <div className="flex items-start gap-5 md:col-span-5">
                {localPhoto(h.photoUrl) ? (
                  <Image src={localPhoto(h.photoUrl)!} alt={`${h.name}, ${h.city}`} width={260} height={173} sizes="(min-width: 768px) 130px, 110px" className="h-[84px] w-[126px] shrink-0 rounded-2xl object-cover md:h-[96px] md:w-[144px]" />
                ) : (
                  <Avatar name={h.name} size={96} round={false} hospital />
                )}
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold uppercase tracking-[0.16em] text-teal-deep">
                    <span>{h.city}, {h.state}</span>
                    {h.accreditations.length > 0 && <><span aria-hidden>·</span><span>{h.accreditations.join(" · ")}</span></>}
                  </p>
                  <h2 className="mt-3 text-4xl leading-[1.06] text-navy md:text-5xl">{h.name}</h2>
                  {h.beds && <p className="mt-3 font-display text-2xl tabular-nums text-navy/65">{h.beds} beds</p>}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-6 md:col-span-7">
                <div>
                  <p className="max-w-2xl text-lg leading-relaxed text-navy/85">{h.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {h.specialties.map((s) => {
                      const active = specialty === s;
                      return (
                        <button key={s} type="button" aria-pressed={active} onClick={() => setSpecialty(active ? "All" : s)}
                          className={`rounded-full px-3.5 py-1 text-xs font-semibold tracking-wide transition ${active ? "bg-teal text-white" : "border border-navy/20 text-navy/80 hover:border-teal hover:text-teal-deep"}`}>
                          {s}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-navy/10 pt-4">
                  {h.doctorCount > 0
                    ? <Link href={`/hospitals/${h.id}/doctors`} className="lp-link text-sm md:text-base">Meet the doctors ({h.doctorCount})</Link>
                    : <span className="text-sm text-navy/60">Doctor profiles coming soon</span>}
                  <Link href="/register" className="lp-link text-sm md:text-base">Share your case</Link>
                </div>
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
