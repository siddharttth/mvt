import Link from "next/link";
import { STORIES } from "@/components/landing/data";

/** Crawlable links between the public pages. */
export default function SiteLinks() {
  return (
    <nav aria-label="More about Curavia" className="flex flex-wrap justify-center gap-x-5 gap-y-2 font-semibold">
      {STORIES.map((s) => (
        <Link key={s.id} href={`/treatment-in-india/${s.id}`} className="underline underline-offset-4">For patients from {s.id === "canada" ? "Canada" : `the ${s.country}`}</Link>
      ))}
      <Link href="/faq" className="underline underline-offset-4">Questions and answers</Link>
    </nav>
  );
}
