import Link from "next/link";
import Image from "next/image";
import { getUser, homeFor } from "@/lib/auth";
import GlobeStage from "@/components/landing/GlobeStage";
import Numbers from "@/components/landing/Numbers";
import Journey from "@/components/landing/Journey";
import LiveBoard from "@/components/landing/LiveBoard";
import WorldStage from "@/components/landing/WorldStage";
import Reveal from "@/components/landing/Reveal";

export default async function Home() {
  const user = await getUser();
  return (
    <div className="lp bg-lime text-navy">
      <WorldStage />

      <header className="lp-header fixed inset-x-0 top-0 z-30 md:absolute">
        <div className="mx-auto flex max-w-[1560px] items-center justify-between px-6 py-3 md:px-14 md:py-6">
          <Link href="/" className="flex items-center gap-2.5">
            <Image src="/logo/logo-curavia-mark.png" alt="" width={205} height={179} style={{ width: "auto", height: 44 }} priority />
            <span className="font-display text-3xl tracking-tight">Curavia</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm font-semibold">
            <a href="#journey" className="hidden text-navy/70 hover:text-navy sm:block">How it works</a>
            <Link href="/hospitals" className="hidden text-navy/70 hover:text-navy sm:block">Hospitals</Link>
            {user ? (
              <Link href={homeFor(user.role)} className="lp-btn lp-btn-sm">Open dashboard</Link>
            ) : (
              <>
                <Link href="/login" className="text-navy/70 hover:text-navy">Sign in</Link>
                <span className="hidden md:inline-flex">
                  <Link href="/register" className="lp-btn lp-btn-sm">Start a case</Link>
                </span>
              </>
            )}
          </nav>
        </div>
      </header>

      <GlobeStage />
      <Numbers />
      <Journey />
      <LiveBoard />

      <section data-cam="end" className="relative z-10 mx-auto max-w-5xl px-6 py-36 text-center">
        <Reveal>
          <h2 className="text-6xl leading-[1] md:text-8xl">Tell us your case. <em>We take it from there.</em></h2>
          <p className="mx-auto mt-6 max-w-lg text-lg text-navy/75">It is free to share your case. A coordinator reads it within a day and tells you what happens next.</p>
          <Link href="/register" className="lp-btn lp-btn-lg mt-10">Share your case</Link>
        </Reveal>
      </section>

      <footer className="relative z-10 border-t border-navy/15 px-5 py-8 text-center text-sm text-navy/60">
        Curavia arranges and coordinates your stay. It does not provide medical care; your treatment is given by the hospital. Prototype build.
      </footer>
    </div>
  );
}
