import Link from "next/link";
import AuthHeader from "@/components/auth/AuthHeader";
import SiteLinks from "./SiteLinks";
import PhotoCircle from "./PhotoCircle";
import { PHOTOS } from "@/lib/content/photos";
import { Art, INK, TINT } from "./art";

// Same width and side padding as the header, so content lines up with the logo and the header link.
const WIDE = "mx-auto max-w-[1560px] px-4 sm:px-6 md:px-14";

type Props = {
  eyebrow: string; title: string; intro: string; children: React.ReactNode;
  crumbs?: { name: string; path: string }[];
  /** Which illustration and colour the page wears. */
  art?: string;
};

/** A plain, fast, readable page in the landing style, for the questions people search for. */
export default function ContentPage({ eyebrow, title, intro, children, crumbs, art = "brand" }: Props) {
  const photo = PHOTOS[art];
  return (
    <div className="lp min-h-dvh bg-lime text-navy" style={{ "--tint": TINT, "--ink": INK } as React.CSSProperties}>
      <AuthHeader right={<Link href="/register" className="lp-link">Share your case</Link>} />
      <main className={`${WIDE} pb-14 pt-2`}>
        <div className="py-5 max-lg:flex max-lg:flex-col lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-center lg:gap-10 lg:py-6">
          <div className="relative">
            {!photo && <span className="mb-3 grid size-16 place-items-center rounded-2xl bg-[#fffdf6] lg:hidden"><Art slug={art} className="size-12" /></span>}
            {crumbs ? (
              <nav aria-label="Breadcrumb" className="text-sm font-semibold text-teal-deep">
                <Link href="/" className="hover:underline">Home</Link> / <Link href={crumbs[0].path} className="hover:underline">{crumbs[0].name}</Link>
              </nav>
            ) : (
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-deep">{eyebrow}</p>
            )}
            <h1 className="mt-3 text-[2.6rem] leading-[1.02] md:text-[4rem] xl:text-[4.6rem]">{title}</h1>
            <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-navy/85">{intro}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link href="/register" className="lp-btn lp-btn-lg max-sm:w-full">Share your case</Link>
              <p className="text-sm text-navy/70">Free. Hospital opinions usually in 48–72 hours.</p>
            </div>
          </div>
          {photo ? (
            <div className="max-lg:order-first"><PhotoCircle photo={photo} slug={art} /></div>
          ) : (
            <div className="relative mx-auto grid aspect-square w-full max-w-[18rem] place-items-center max-lg:hidden">
              <span aria-hidden="true" className="absolute inset-0 rounded-full border-2 border-dashed border-teal opacity-40" />
              <span aria-hidden="true" className="absolute inset-7 rounded-full bg-[#fffdf6]/70" />
              <Art slug={art} className="relative w-3/5" />
            </div>
          )}
        </div>
        {children}
        <div className="mt-10 flex items-center justify-between gap-8 rounded-[2rem] bg-navy p-6 text-[#fffdf6] sm:p-10">
          <p className="font-display text-3xl leading-tight max-lg:hidden">Tell us your case. We take it from there.</p>
          <Link href="/register" className="lp-btn lp-btn-lg shrink-0 max-lg:w-full">Share your case</Link>
        </div>
      </main>
      <footer className="border-t border-navy/15 py-8 text-sm text-navy/60">
        <div className={WIDE}>
          <SiteLinks />
          <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3">
            <p className="font-display text-2xl text-navy">Where care crosses borders</p>
            <Link href="/photo-credits" className="hover:underline">Photo credits</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
