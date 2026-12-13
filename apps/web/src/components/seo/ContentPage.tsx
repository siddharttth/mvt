import Link from "next/link";
import AuthHeader from "@/components/auth/AuthHeader";
import SiteLinks from "./SiteLinks";

/** A plain, fast, readable page in the landing style, for the questions people search for. */
type Props = { eyebrow: string; title: string; intro: string; children: React.ReactNode; crumbs?: { name: string; path: string }[] };

export default function ContentPage({ eyebrow, title, intro, children, crumbs }: Props) {
  return (
    <div className="lp min-h-dvh bg-lime text-navy">
      <AuthHeader right={<Link href="/register" className="lp-link">Share your case</Link>} />
      <main className="mx-auto max-w-3xl px-6 pb-20 pt-8 md:pt-14">
        {crumbs ? (
          <nav aria-label="Breadcrumb" className="text-sm font-semibold text-teal-deep">
            <Link href="/" className="hover:underline">Home</Link> / <Link href={crumbs[0].path} className="hover:underline">{crumbs[0].name}</Link>
          </nav>
        ) : (
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-deep">{eyebrow}</p>
        )}
        <h1 className="mt-4 text-[2.8rem] leading-[1.02] md:text-[4.2rem]">{title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-navy/80">{intro}</p>
        {children}
        <Link href="/register" className="lp-btn lp-btn-lg mt-12 max-md:w-full">Share your case</Link>
      </main>
      <footer className="border-t border-navy/15 px-5 py-8 text-center text-sm text-navy/60">
        <SiteLinks />
        <p className="mt-4">Curavia arranges and coordinates your stay. It does not provide medical care; your treatment is given by the hospital.</p>
      </footer>
    </div>
  );
}
