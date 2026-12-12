import Link from "next/link";
import Image from "next/image";
import { getUser, homeFor } from "@/lib/auth";
import GlobeStage from "@/components/landing/GlobeStage";
import Numbers from "@/components/landing/Numbers";
import Journey from "@/components/landing/Journey";
import LiveBoard from "@/components/landing/LiveBoard";
import Reveal from "@/components/landing/Reveal";

export default async function Home() {
  const user = await getUser();
  return (
    <div className="bg-lime text-navy">
      <header className="absolute inset-x-0 top-0 z-30">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <Link href="/" className="flex items-center gap-2.5">
            <Image src="/logo/logo-curavia-mark.png" alt="" width={44} height={44} className="h-11 w-auto" priority />
            <span className="font-display text-2xl font-semibold tracking-tight">Curavia</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm font-semibold">
            <a href="#journey" className="hidden text-navy/70 hover:text-navy sm:block">How it works</a>
            <Link href="/hospitals" className="hidden text-navy/70 hover:text-navy sm:block">Hospitals</Link>
            {user ? (
              <Link href={homeFor(user.role)} className="lp-btn lp-btn-sm">Open dashboard</Link>
            ) : (
              <>
                <Link href="/login" className="text-navy/70 hover:text-navy">Sign in</Link>
                <Link href="/register" className="lp-btn lp-btn-sm">Start a case</Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <GlobeStage />
      <Numbers />
      <Journey />
      <LiveBoard />

      <section className="mx-auto max-w-4xl px-5 py-32 text-center">
        <Reveal>
          <h2 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">Tell us your case. We take it from there.</h2>
          <p className="mx-auto mt-6 max-w-lg text-lg text-navy/75">It is free to share your case. A coordinator reads it within a day and tells you what happens next.</p>
          <Link href="/register" className="lp-btn lp-btn-lg mt-10">Share your case</Link>
        </Reveal>
      </section>

      <footer className="border-t border-navy/15 px-5 py-8 text-center text-sm text-navy/60">
        Curavia arranges and coordinates your stay. It does not provide medical care; your treatment is given by the hospital. Prototype build.
      </footer>
    </div>
  );
}
