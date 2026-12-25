import Link from "next/link";
import SiteLinks from "./SiteLinks";

/** The footer shared by every public content page. */
export default function SiteFooter() {
  return (
    <footer className="border-t border-navy/15 py-8 text-sm text-navy/60">
      <div className="mx-auto max-w-[1560px] px-4 sm:px-6 md:px-14">
        <SiteLinks />
        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3">
          <p className="font-display text-2xl text-navy">Where care crosses borders</p>
          <Link href="/photo-credits" className="hover:underline">Photo credits</Link>
        </div>
      </div>
    </footer>
  );
}
