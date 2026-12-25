import type { Metadata } from "next";
import Link from "next/link";
import AuthHeader from "@/components/auth/AuthHeader";
import { DOCTOR_PHOTOS, HOSPITAL_PHOTOS, PHOTOS } from "@/lib/content/photos";

// Required by the photos' licences. Nothing here for search engines.
export const metadata: Metadata = { title: "Photo credits", robots: { index: false } };

export default function PhotoCredits() {
  return (
    <div className="lp min-h-dvh bg-lime text-navy">
      <AuthHeader right={<Link href="/register" className="lp-link">Share your case</Link>} />
      <main className="mx-auto max-w-3xl px-6 pb-16 pt-8">
        <h1 className="text-5xl">Photo credits</h1>
        <p className="mt-4 leading-relaxed text-navy/80">Photos on our treatment pages come from Wikimedia Commons, cropped, and illustrate each treatment; they do not show our patients, doctors or hospitals. Where a doctor appears on our hospital pages, the photo is credited below.</p>
        <ul className="mt-8 divide-y divide-navy/15 border-y border-navy/15">
          {Object.entries(PHOTOS).map(([slug, p]) => (
            <li key={slug} className="py-3">
              <Link href={`/treatments/${slug}`} className="font-semibold hover:underline">{p.caption}</Link>
              <p className="text-sm text-navy/70">
                <a href={p.source} target="_blank" rel="noopener" className="underline underline-offset-2">Original</a> by {p.author},{" "}
                {p.licenceUrl ? <a href={p.licenceUrl} target="_blank" rel="noopener license" className="underline underline-offset-2">{p.licence}</a> : p.licence}
              </p>
            </li>
          ))}
        </ul>
        <h2 className="mt-10 text-3xl">Hospitals</h2>
        <ul className="mt-3 divide-y divide-navy/15 border-y border-navy/15">
          {HOSPITAL_PHOTOS.map((p) => (
            <li key={p.file} className="py-3">
              <p className="font-semibold">{p.hospital}</p>
              <p className="text-sm text-navy/70">
                {"from" in p ? (
                  <>From {p.from}&apos;s <a href={p.source} target="_blank" rel="noopener" className="underline underline-offset-2">official website</a>, cropped</>
                ) : (
                  <>{p.shows ? `Shows ${p.shows}. ` : ""}<a href={p.source} target="_blank" rel="noopener" className="underline underline-offset-2">Original</a> by {p.author},{" "}
                    <a href={p.licenceUrl} target="_blank" rel="noopener license" className="underline underline-offset-2">{p.licence}</a>, cropped</>
                )}
              </p>
            </li>
          ))}
        </ul>
        {DOCTOR_PHOTOS.length > 0 && (
          <>
            <h2 className="mt-10 text-3xl">Doctors</h2>
            <ul className="mt-3 divide-y divide-navy/15 border-y border-navy/15">
              {DOCTOR_PHOTOS.map((p) => (
                <li key={p.file} className="py-3">
                  <p className="font-semibold">{p.doctor}</p>
                  <p className="text-sm text-navy/70">
                    {"from" in p ? (
                      <>From {p.from}&apos;s <a href={p.source} target="_blank" rel="noopener" className="underline underline-offset-2">official doctor profile</a>, cropped</>
                    ) : (
                      <><a href={p.source} target="_blank" rel="noopener" className="underline underline-offset-2">Original</a> by {p.author},{" "}
                        <a href={p.licenceUrl} target="_blank" rel="noopener license" className="underline underline-offset-2">{p.licence}</a>, cropped</>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </>
        )}
      </main>
    </div>
  );
}
