"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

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
};

// Patients search by treatment ("knee", "heart bypass", "ivf"); hospitals list
// clinical specialties ("Orthopedics", "Cardiology", "Fertility"). Bridge the two vocabularies
// so a treatment word also matches hospitals in the corresponding specialty.
const TREATMENT_SPECIALTIES: { terms: string[]; specialties: string[] }[] = [
  { terms: ["knee", "hip", "joint", "bone", "arthrit", "fracture", "orthop"], specialties: ["Orthopedics", "Orthopaedics"] },
  { terms: ["spine", "back", "disc", "sciatica"], specialties: ["Orthopedics", "Orthopaedics", "Neurology"] },
  { terms: ["heart", "bypass", "cabg", "valve", "cardiac", "stent", "angioplasty", "coronary"], specialties: ["Cardiology", "Cardiothoracic Surgery"] },
  { terms: ["cancer", "tumor", "tumour", "chemotherapy", "radiotherapy", "oncolog"], specialties: ["Oncology"] },
  { terms: ["ivf", "fertil", "infertility", "baby", "reproductive"], specialties: ["Fertility"] },
  { terms: ["weight loss", "bariatric", "gastric", "sleeve", "obes", "stomach"], specialties: ["Gastroenterology", "General Surgery", "Bariatric Surgery"] },
  { terms: ["cataract", "eye", "vision", "lasik"], specialties: ["Ophthalmology"] },
  { terms: ["kidney", "renal", "liver", "transplant", "dialysis"], specialties: ["Nephrology", "Hepatology", "Transplant"] },
];

export default function HospitalDirectory({ hospitals }: { hospitals: PublicHospital[] }) {
  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState("All");

  const specialties = useMemo(() => {
    const set = new Set<string>();
    for (const h of hospitals) for (const s of h.specialties) set.add(s);
    return ["All", ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [hospitals]);

  // Specialties implied by the treatments named in the search, e.g. "knee" -> Orthopedics.
  const matchedSpecialties = useMemo(() => {
    const q = query.trim().toLowerCase();
    const set = new Set<string>();
    if (!q) return set;
    for (const { terms, specialties } of TREATMENT_SPECIALTIES) {
      if (terms.some((t) => q.includes(t))) {
        for (const s of specialties) set.add(s.toLowerCase());
      }
    }
    return set;
  }, [query]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return hospitals.filter((h) => {
      if (specialty !== "All" && !h.specialties.includes(specialty)) return false;
      if (!q) return true;
      return (
        h.name.toLowerCase().includes(q) ||
        h.city.toLowerCase().includes(q) ||
        h.state.toLowerCase().includes(q) ||
        h.description.toLowerCase().includes(q) ||
        h.specialties.some((s) => s.toLowerCase().includes(q)) ||
        h.accreditations.some((a) => a.toLowerCase().includes(q)) ||
        h.specialties.some((s) => matchedSpecialties.has(s.toLowerCase()))
      );
    });
  }, [hospitals, query, specialty, matchedSpecialties]);

  const hasFilter = query.trim().length > 0 || specialty !== "All";

  return (
    <div>
      {/* Editorial filter bar: underline search + specialty filters, no heavy boxes */}
      <div className="grid gap-6 border-t border-navy/20 pt-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-12">
        <div>
          <label htmlFor="hospital-search" className="lp-label">Search hospitals, cities, specialties or treatments</label>
          <input
            id="hospital-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Hospital, treatment or city…"
            className="lp-input mt-1 !text-lg md:!text-xl"
          />
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-deep md:pb-2">
          Showing {filtered.length} of {hospitals.length} {hospitals.length === 1 ? "hospital" : "hospitals"}
          {hasFilter && (
            <button
              type="button"
              onClick={() => { setQuery(""); setSpecialty("All"); }}
              className="ml-4 underline underline-offset-4 hover:text-navy"
            >
              Reset
            </button>
          )}
        </p>
      </div>

      {/* Specialty filter strip */}
      <div className="mt-6 flex flex-wrap items-center gap-2.5" role="group" aria-label="Filter by specialty">
        {specialties.map((s) => {
          const active = specialty === s;
          return (
            <button
              key={s}
              type="button"
              onClick={() => setSpecialty(s)}
              aria-pressed={active}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                active
                  ? "bg-teal text-white"
                  : "border border-navy/20 text-navy/75 hover:border-navy/45 hover:text-navy"
              }`}
            >
              {s === "All" ? "All specialties" : s}
            </button>
          );
        })}
      </div>

      {/* Editorial list */}
      {filtered.length === 0 ? (
        <div className="mt-12 border-y border-navy/15 py-16 text-center">
          <p className="font-display text-3xl text-navy md:text-4xl">No partner hospitals match that filter.</p>
          <p className="mt-3 text-base text-navy/70">Try another specialty or clear your search to see all {hospitals.length} partner centres.</p>
          <button
            type="button"
            onClick={() => { setQuery(""); setSpecialty("All"); }}
            className="lp-link mt-6 text-base"
          >
            Show all hospitals
          </button>
        </div>
      ) : (
        <ol className="mt-10 border-b border-navy/15">
          {filtered.map((h, i) => (
            <li
              key={h.id}
              className="grid gap-6 border-t border-navy/15 py-10 md:grid-cols-12 md:gap-10 md:py-12"
            >
              <div className="md:col-span-5 flex gap-5 items-start">
                {h.photoUrl ? (
                  <Image
                    src={h.photoUrl}
                    alt={h.name}
                    width={200}
                    height={200}
                    className="rounded-2xl border border-navy/15 bg-navy/5 md:h-32 md:w-32"
                    style={{ width: "auto", height: "auto" }}
                    priority
                  />
                ) : (
                  <div className="rounded-2xl border border-navy/15 bg-navy/5 md:h-32 md:w-32 flex items-center justify-center font-display text-4xl text-navy/30">
                    {h.name[0]}
                  </div>
                )}
                <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold uppercase tracking-[0.16em] text-teal-deep">
                  <span className="h-px w-6 bg-teal/60" aria-hidden />
                  <span>{h.city}, {h.state}</span>
                  {h.accreditations.length > 0 && (
                    <>
                      <span aria-hidden>·</span>
                      <span>{h.accreditations.join(" · ")}</span>
                    </>
                  )}
                </p>

                <h2 className="mt-3 text-4xl leading-[1.06] text-navy md:text-5xl">{h.name}</h2>

                {h.beds && (
                  <p className="mt-3 font-display text-2xl text-navy/65 tabular-nums">
                    {h.beds} beds
                  </p>
                )}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-6 md:col-span-7">
                <div>
                  <p className="max-w-2xl text-lg leading-relaxed text-navy/85">{h.description}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {h.specialties.map((s) => {
                      const active = specialty === s;
                      return (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSpecialty(active ? "All" : s)}
                          className={`rounded-full px-3.5 py-1 text-xs font-semibold tracking-wide transition ${
                            active
                              ? "bg-teal text-white"
                              : "border border-navy/20 text-navy/80 hover:border-teal hover:text-teal-deep"
                          }`}
                        >
                          {s}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-navy/10 pt-4">
                  <Link href="/register" className="lp-link text-sm md:text-base">
                    Request a quote via coordinator
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
